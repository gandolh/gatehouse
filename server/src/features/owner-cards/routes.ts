import type { FastifyPluginAsyncZod } from "@fastify/type-provider-zod";
import { ownerCardsAnswer, ownerCardsSchema } from "@gatehouse/shared";
import { loadCards } from "@gatehouse/shared/load";
import { ownerOnly } from "../../plugins/auth.js";

export interface OwnerCardsOptions {
  cardsFile: string;
  publicOrigin: string;
}

export const ownerCardRoutes: FastifyPluginAsyncZod<OwnerCardsOptions> = async (app, options) => {
  const answer = ownerCardsAnswer(loadCards(options.cardsFile), options.publicOrigin);

  app.get(
    "/v1/owner/cards",
    { preHandler: ownerOnly, schema: { response: { 200: ownerCardsSchema } } },
    async (_request, reply) => {
      reply.header("cache-control", "no-store");
      return answer;
    },
  );
};
