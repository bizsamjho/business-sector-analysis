/** Centralized HTTP client with request timeout, typed errors, and lightweight GET caching. */

export class ApiError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code = 'request_failed') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_CACHE_TTL_MS = 60_000;
const responseCache = new Map<string, CacheEntry>();

export function clearApiCache(): void {
  responseCache.clear();
}

export async function apiGet<T>(
  path: string,
  options: { signal?: AbortSignal; cacheTtlMs?: number; skipCache?: boolean } = {},
): Promise<T> {
  const { signal, cacheTtlMs = DEFAULT_CACHE_TTL_MS, skipCache = false } = options;

  if (!skipCache) {
    const cached = responseCache.get(path);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data as T;
    }
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), DEFAULT_TIMEOUT_MS);

  const forwardAbort = () => controller.abort();
  signal?.addEventListener('abort', forwardAbort);

  try {
    const response = await fetch(path, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });

    if (!response.ok) {
      let message = `Request failed (${response.status})`;
      let code = 'http_error';
      try {
        const body = (await response.json()) as {
          detail?: string;
          error?: { code?: string; message?: string };
        };
        message = body.error?.message || body.detail || message;
        code = body.error?.code || code;
      } catch {
        // Non-JSON error body — keep default status message.
      }
      throw new ApiError(message, response.status, code);
    }

    const data = (await response.json()) as T;
    if (cacheTtlMs > 0 && !skipCache) {
      responseCache.set(path, { data, expiresAt: Date.now() + cacheTtlMs });
    }
    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw error;
    }
    throw new ApiError(
      'Unable to reach the BizSamjho research API. Please verify the backend service is running.',
      0,
      'network_error',
    );
  } finally {
    clearTimeout(timeoutId);
    signal?.removeEventListener('abort', forwardAbort);
  }
}
