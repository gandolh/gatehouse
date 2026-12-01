import { existsSync } from "node:fs";
import { isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { z } from "zod";
import { parseTrustedProxies, wardClientOptionsFromEnv, type WardClientOptions } from "../vendor/ward/ward-auth.js";

const REPO_ROOT = fileURLToPath(new URL("../../", import.meta.url));

const ENV_FILE = resolve(REPO_ROOT, ".env");

export const AUTH_ROUTE_PREFIX = "/auth";

const WARD_CALLBACK_PATH = `${AUTH_ROUTE_PREFIX}/ward/callback`;

export interface Config {
  host: string;
  port: number;
  publicOrigin: string;
  apiPrefix: string;
  dataDir: string;
  cardsFile: string;
  ward: WardClientOptions | undefined;
  trustedProxies: string[];
}

export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

function unset(value: unknown): unknown {
  return typeof value === "string" && value.trim() === "" ? undefined : value;
}

const envSchema = z.object({
  HOST: z.preprocess(unset, z.string().trim().default("127.0.0.1")),
  PORT: z.preprocess(
    unset,
    z.coerce
      .number<string>({ error: "PORT must be a port number (1-65535)." })
      .int({ error: "PORT must be a port number (1-65535)." })
      .min(1, { error: "PORT must be a port number (1-65535)." })
      .max(65535, { error: "PORT must be a port number (1-65535)." })
      .default(8815),
  ),
  PUBLIC_ORIGIN: z.preprocess(
    unset,
    z
      .string()
      .refine((value) => URL.canParse(value) && new URL(value).origin === value, {
        error: "PUBLIC_ORIGIN must be a bare origin such as https://example.org: no path and no trailing slash.",
      })
      .default("http://localhost:5182"),
  ),
  GATEHOUSE_API_PREFIX: z.preprocess(
    unset,
    z
      .string()
      .regex(/^\/[^\s?#]*[^/\s?#]$/, {
        error: "GATEHOUSE_API_PREFIX must be a path such as /gatehouse-api: a leading slash and no trailing slash.",
      })
      .default("/gatehouse-api"),
  ),
  GATEHOUSE_DATA_DIR: z.preprocess(unset, z.string().trim().default("data")),
  GATEHOUSE_CARDS_FILE: z.preprocess(unset, z.string().trim().default("content/cards.json")),
  AUTH_TRUSTED_PROXIES: z.preprocess(
    unset,
    z
      .string()
      .refine(isProxyList, {
        error: "AUTH_TRUSTED_PROXIES must be addresses or CIDR ranges, comma-separated, with no /0 among them.",
      })
      .optional(),
  ),
});

function isProxyList(value: string): boolean {
  try {
    parseTrustedProxies(value);
    return true;
  } catch {
    return false;
  }
}

function proxyList(value: string | undefined): string[] {
  return (value ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter((entry) => entry !== "");
}

function fromRoot(path: string): string {
  return isAbsolute(path) ? path : resolve(REPO_ROOT, path);
}

function wardSettings(
  env: NodeJS.ProcessEnv,
  where: { publicOrigin: string; apiPrefix: string } | undefined,
  problems: string[],
): WardClientOptions | undefined {
  let ward: WardClientOptions | undefined;
  try {
    ward = wardClientOptionsFromEnv(env);
  } catch (error) {
    problems.push(
      `${error instanceof Error ? error.message : String(error)}. Set all of them, or leave WARD_OIDC_ISSUER empty to run without Sign in with Ward.`,
    );
    return undefined;
  }
  if (ward === undefined || where === undefined) return ward;
  const callback = `${where.publicOrigin}${where.apiPrefix}${WARD_CALLBACK_PATH}`;
  if (ward.redirectUri !== callback) {
    problems.push(
      `WARD_OIDC_REDIRECT_URI must be the callback as the browser reaches it: PUBLIC_ORIGIN, then ${where.apiPrefix}${WARD_CALLBACK_PATH}.`,
    );
  }
  return ward;
}

function describeIssue(issue: z.core.$ZodIssue): string {
  const key = String(issue.path[0] ?? "");
  return issue.message.startsWith(key) ? issue.message : `${key}: ${issue.message}`;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): Config {
  const problems: string[] = [];
  const parsed = envSchema.safeParse(env);
  if (!parsed.success) problems.push(...parsed.error.issues.map(describeIssue));
  const where = parsed.success
    ? { publicOrigin: parsed.data.PUBLIC_ORIGIN, apiPrefix: parsed.data.GATEHOUSE_API_PREFIX }
    : undefined;
  const ward = wardSettings(env, where, problems);
  if (!parsed.success || problems.length > 0) throw new ConfigError(problems.join("\n"));
  const values = parsed.data;
  return {
    host: values.HOST,
    port: values.PORT,
    publicOrigin: values.PUBLIC_ORIGIN,
    apiPrefix: values.GATEHOUSE_API_PREFIX,
    dataDir: fromRoot(values.GATEHOUSE_DATA_DIR),
    cardsFile: fromRoot(values.GATEHOUSE_CARDS_FILE),
    ward,
    trustedProxies: proxyList(values.AUTH_TRUSTED_PROXIES),
  };
}

export function readEnvFile(path: string = ENV_FILE): string | undefined {
  if (!existsSync(path)) return undefined;
  process.loadEnvFile(path);
  return path;
}
