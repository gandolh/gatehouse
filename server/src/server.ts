import closeWithGrace from "close-with-grace";
import { buildApp } from "./app.js";
import { ConfigError, loadConfig, readEnvFile, type Config } from "./config.js";

const envFile = readEnvFile();

let config: Config;
try {
  config = loadConfig();
} catch (error) {
  if (!(error instanceof ConfigError)) throw error;
  console.error(`Gatehouse's API cannot start:\n${error.message}`);
  process.exit(1);
}

const app = await buildApp(config, {
  server: {
    logger: true,
    trustProxy: ["loopback", ...config.trustedProxies],
    connectionTimeout: 30_000,
    requestTimeout: 60_000,
    keepAliveTimeout: 125_000,
  },
});
app.log.info(
  envFile === undefined ? "no .env: settings from the environment" : "settings from .env and the environment",
);
app.log.info(
  config.ward === undefined
    ? "WARD_OIDC_ISSUER is not set: Sign in with Ward is off, so nobody can sign in"
    : "Sign in with Ward is on",
);

closeWithGrace({ delay: 10_000, logger: app.log }, async ({ signal, err }) => {
  if (err) app.log.error({ err }, "closing after an uncaught error");
  else app.log.info(`closing on ${signal ?? "request"}`);
  await app.close();
});

await app.listen({ host: config.host, port: config.port });
