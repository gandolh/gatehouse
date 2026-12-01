import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import type { FastifyInstance } from "fastify";
import type { Accounts } from "../../vendor/ward/ward-auth.js";
import { buildApp } from "../app.js";
import { loadConfig } from "../config.js";
import { openAccounts } from "../db/accounts.js";
import { SESSION_COOKIE } from "../plugins/auth.js";

export interface TestAppOptions {
  env?: NodeJS.ProcessEnv;
  extend?: (app: FastifyInstance) => void;
  wardFetch?: typeof fetch;
}

export interface TestApp {
  app: FastifyInstance;
  accounts: Accounts;
}

export async function buildTestApp(options: TestAppOptions = {}): Promise<TestApp> {
  const dataDir = await mkdtemp(join(tmpdir(), "gatehouse-test-"));
  const database = openAccounts(dataDir);
  let app: FastifyInstance;
  try {
    app = await buildApp(loadConfig({ GATEHOUSE_DATA_DIR: dataDir, ...options.env }), {
      accounts: database,
      ...(options.wardFetch && { wardFetch: options.wardFetch }),
    });
  } catch (error) {
    database.close();
    await rm(dataDir, { recursive: true, force: true });
    throw error;
  }
  options.extend?.(app);
  app.addHook("onClose", async () => {
    await rm(dataDir, { recursive: true, force: true });
  });
  return { app, accounts: database.accounts };
}

export async function sessionCookie(accounts: Accounts, role: string, username = `user-${role}`): Promise<string> {
  const user = await accounts.createUser({ username, role });
  const { token } = await accounts.startSession(user.id);
  return `${SESSION_COOKIE}=${token}`;
}
