import { serializerCompiler, validatorCompiler } from "@fastify/type-provider-zod";
import Fastify, { type FastifyInstance, type FastifyServerOptions } from "fastify";
import type { Config } from "./config.js";
import { openAccounts, type AccountsDb } from "./db/accounts.js";
import { healthRoutes } from "./features/health/index.js";
import { ownerCardRoutes } from "./features/owner-cards/index.js";
import { stripPrefix } from "./lib/url.js";
import { auth } from "./plugins/auth.js";
import { errors } from "./plugins/errors.js";

type ServerOptions = Pick<
  FastifyServerOptions,
  "logger" | "trustProxy" | "connectionTimeout" | "requestTimeout" | "keepAliveTimeout"
>;

export interface BuildAppOptions {
  server?: ServerOptions;
  accounts?: AccountsDb;
  wardFetch?: typeof fetch;
}

export async function buildApp(config: Config, options: BuildAppOptions = {}): Promise<FastifyInstance> {
  const database = options.accounts ?? openAccounts(config.dataDir);
  const app = Fastify({
    ...options.server,
    rewriteUrl: (request) => stripPrefix(request.url ?? "/", config.apiPrefix),
  });
  app.addHook("onClose", async () => {
    database.close();
  });
  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  await app.register(errors);
  const ward = config.ward && options.wardFetch ? { ...config.ward, fetch: options.wardFetch } : config.ward;
  await app.register(auth, {
    accounts: database.accounts,
    ward,
    publicOrigin: config.publicOrigin,
    apiPrefix: config.apiPrefix,
    trustedProxies: config.trustedProxies,
  });

  await app.register(healthRoutes);
  await app.register(ownerCardRoutes, { cardsFile: config.cardsFile, publicOrigin: config.publicOrigin });

  return app;
}
