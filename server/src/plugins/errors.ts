import { hasZodFastifySchemaValidationErrors, ResponseSerializationError } from "@fastify/type-provider-zod";
import type { FastifyPluginAsync } from "fastify";
import fp from "fastify-plugin";
import { ApiError, ERROR_STATUS, type ErrorBody, type ErrorCode, type Issue } from "../lib/api-error.js";

const INTERNAL_MESSAGE = "Gatehouse's API hit an error; its log says why.";

function errorBody(error: ErrorCode, message: string, issues?: Issue[]): ErrorBody {
  return issues === undefined ? { error, message } : { error, message, issues };
}

function clientErrorCode(status: number): ErrorCode {
  if (status === 401) return "unauthorized";
  if (status === 403) return "forbidden";
  if (status === 404) return "not_found";
  if (status === 413) return "too_large";
  return "bad_request";
}

function statusOf(error: unknown): number | undefined {
  if (typeof error !== "object" || error === null || !("statusCode" in error)) return undefined;
  return typeof error.statusCode === "number" ? error.statusCode : undefined;
}

function clientMessage(error: unknown): string {
  if (error instanceof SyntaxError) return "The body is not valid JSON.";
  return error instanceof Error ? error.message : "The request is not valid.";
}

const errorHandling: FastifyPluginAsync = async (app) => {
  app.setErrorHandler((error: unknown, request, reply) => {
    if (error instanceof ApiError)
      return reply.code(ERROR_STATUS[error.code]).send(errorBody(error.code, error.message));

    if (hasZodFastifySchemaValidationErrors(error)) {
      const where = error.validationContext ?? "request";
      const issues = error.validation.map((issue) => ({
        path: `${where}${issue.instancePath}`,
        message: issue.message ?? "is not valid",
      }));
      return reply.code(400).send(errorBody("validation", "The request is not valid.", issues));
    }

    const status = statusOf(error);
    if (status !== undefined && status >= 400 && status < 500) {
      return reply.code(status).send(errorBody(clientErrorCode(status), clientMessage(error)));
    }

    if (error instanceof ResponseSerializationError) {
      request.log.error(
        { err: { name: error.name, code: error.code }, method: error.method, url: error.url },
        "a reply doesn't match its response schema",
      );
    } else {
      request.log.error({ err: error }, "unhandled error");
    }
    return reply.code(500).send(errorBody("internal", INTERNAL_MESSAGE));
  });

  app.setNotFoundHandler((request, reply) =>
    reply.code(404).send(errorBody("not_found", `There is no route ${request.method} ${request.url}.`)),
  );
};

export const errors = fp(errorHandling, { name: "gatehouse-errors" });
