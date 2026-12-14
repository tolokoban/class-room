/**
 * HTTP helpers for the signaling server.
 * Adapted from `tgd2/lib/src/rtc/com/signaling/http.ts`.
 */

/**
 * The signaling server answered with an HTTP error status.
 */
export class SignalingHttpError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

/**
 * The signaling server could not be reached at all.
 */
export class SignalingNetworkError extends Error {}

/**
 * Send a request to the signaling server and parse its JSON response.
 * @throws `SignalingHttpError` or `SignalingNetworkError`.
 */
export async function signalingRequest<T = unknown>(
  baseUrl: string,
  path: string,
  init: RequestInit,
): Promise<T> {
  const headers = new Headers(init.headers);
  // Without it, the server would answer with its HTML frontend.
  headers.set("Accept", "application/json");
  if (init.body) headers.set("Content-Type", "application/json");
  let resp: Response;
  try {
    resp = await fetch(`${baseUrl.replace(/\/+$/, "")}${path}`, { ...init, headers });
  } catch (ex) {
    throw new SignalingNetworkError(
      `Unable to reach the signaling server ${baseUrl}: ${ex instanceof Error ? ex.message : String(ex)}`,
    );
  }
  const text = await resp.text().catch(() => "");
  let data: unknown = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    // Not JSON: `data` stays null and the raw text is reported below.
  }
  if (!resp.ok) {
    const message =
      data && typeof data === "object" && "error" in data
        ? String(data.error)
        : text || resp.statusText;
    throw new SignalingHttpError(resp.status, `Signaling server error ${resp.status}: ${message}`);
  }
  return data as T;
}

/**
 * Temporary errors are worth a retry: network failures, rate limiting (429) and server errors (5xx).
 * The others (401: unknown peer, 404: unknown room...) are final.
 */
export function isRetryableSignalingError(ex: unknown): boolean {
  if (ex instanceof SignalingNetworkError) return true;
  if (ex instanceof SignalingHttpError) return ex.status === 429 || ex.status >= 500;
  return false;
}
