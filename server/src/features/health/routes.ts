import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { z } from "zod";

const healthSchema = z.object({ ok: z.literal(true) });

export const healthRoutes: FastifyPluginAsyncZod = async (app) => {
  app.get("/v1/health", { schema: { response: { 200: healthSchema } } }, () => ({ ok: true as const }));
};
