import { errorBodySchema } from "@gatehouse/shared";

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly reason: string | undefined;

  constructor(status: number, code: string, message: string, reason?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.reason = reason;
  }
}

interface ResponseSchema<T> {
  safeParse(data: unknown): { success: true; data: T } | { success: false };
}

interface RequestOptions {
  method?: "GET" | "POST";
  signal?: AbortSignal;
}

async function send(path: string, { method = "GET", signal }: RequestOptions): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(path, {
      method,
      headers: { accept: "application/json" },
      credentials: "same-origin",
      cache: "no-store",
      ...(signal && { signal }),
    });
  } catch {
    throw new ApiError(0, "network", "The API can't be reached.");
  }
  if (response.ok) return response;
  const parsed = errorBodySchema.safeParse(await response.json().catch(() => undefined));
  if (!parsed.success) throw new ApiError(response.status, "bad_response", `The API answered ${response.status}.`);
  throw new ApiError(response.status, parsed.data.error, parsed.data.message ?? parsed.data.error, parsed.data.reason);
}

export async function apiJson<T>(path: string, schema: ResponseSchema<T>, options: RequestOptions = {}): Promise<T> {
  const response = await send(path, options);
  const parsed = schema.safeParse(await response.json().catch(() => undefined));
  if (!parsed.success) {
    throw new ApiError(response.status, "bad_response", "The API's answer isn't what this page expects.");
  }
  return parsed.data;
}

export async function apiNoContent(path: string, options: RequestOptions): Promise<void> {
  await send(path, options);
}
