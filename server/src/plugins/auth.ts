import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import {
  createWardClient,
  requireRole,
  wardAuth,
  type Accounts,
  type WardClientOptions,
} from "../../vendor/ward/ward-auth.js";
import { AUTH_ROUTE_PREFIX } from "../config.js";
import { isUnder } from "../lib/url.js";

export const SESSION_COOKIE = "gatehouse_session";

export const OWNER_ROLE = "admin";

export const ownerOnly = requireRole(OWNER_ROLE);

const GUARDED_PREFIXES: readonly string[] = ["/v1", AUTH_ROUTE_PREFIX];

export function keepWardRole(wardRole: string): string {
  return wardRole;
}

export interface AuthOptions {
  accounts: Accounts;
  ward: WardClientOptions | undefined;
  publicOrigin: string;
  apiPrefix: string;
  trustedProxies: readonly string[];
}

const authPlugin: FastifyPluginAsync<AuthOptions> = async (app, options) => {
  const ward = options.ward && (await createWardClient(options.ward));
  await app.register(wardAuth, {
    accounts: options.accounts,
    cookieName: SESSION_COOKIE,
    cookiePath: options.apiPrefix,
    publicOrigin: options.publicOrigin,
    routePrefix: AUTH_ROUTE_PREFIX,
    publicRoutes: ["GET /v1/health"],
    allowRename: false,
    isPublic: (_request, path) => !GUARDED_PREFIXES.some((prefix) => isUnder(path, prefix)),
    trustedProxies: options.trustedProxies,
    ...(ward && {
      ward: {
        client: ward,
        loginPath: "/",
        settingsPath: "/",
        afterSignInPath: "/",
        roleFor: keepWardRole,
      },
    }),
  });
};

export const auth = fp(authPlugin, { name: "gatehouse-auth" });
