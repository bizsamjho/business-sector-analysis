/** Centralized HTTP client with timeout, typed errors, in-flight deduplication, caching, and retry. */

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

export interface ApiGetOptions {
  signal?: AbortSignal;
  cacheTtlMs?: number;
  skipCache?: boolean;
  /** Number of automatic retries on transient network or 5xx errors (default: 0). */
  retries?: number;
}

const DEFAULT_TIMEOUT_MS = 10_000;
const DEFAULT_CACHE_TTL_MS = 60_000;
const responseCache = new Map<string, CacheEntry>();
const inflightRequests = new Map<string, Promise<unknown>>();

export function clearApiCache(): void {
  responseCache.clear();
  inflightRequests.clear();
}

/** Invalidate cached GET responses matching a URL path prefix. */
export function invalidateApiCache(pathPrefix: string): void {
  for (const key of responseCache.keys()) {
    if (key.startsWith(pathPrefix)) {
      responseCache.delete(key);
    }
  }
}

async function fetchJsonWithTimeout<T>(path: string, signal?: AbortSignal): Promise<T> {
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

    return (await response.json()) as T;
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

export async function apiGet<T>(path: string, options: ApiGetOptions = {}): Promise<T> {
  const {
    signal,
    cacheTtlMs = DEFAULT_CACHE_TTL_MS,
    skipCache = false,
    retries = 0,
  } = options;

  // Only deduplicate requests that aren't tied to a cancellable caller AbortSignal.
  // Otherwise React StrictMode's mount -> abort -> remount would hand the second mount
  // an already-aborted promise and leave loading=true permanently.
  const canDedupe = !skipCache && !signal;

  if (!skipCache) {
    const cached = responseCache.get(path);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.data as T;
    }
    if (canDedupe) {
      const existing = inflightRequests.get(path);
      if (existing) {
        return existing as Promise<T>;
      }
    }
  }

  const execute = async (): Promise<T> => {
    let lastError: unknown;
    try {
      for (let attempt = 0; attempt <= retries; attempt += 1) {
        try {
          const data = await fetchJsonWithTimeout<T>(path, signal);
          if (cacheTtlMs > 0 && !skipCache) {
            responseCache.set(path, { data, expiresAt: Date.now() + cacheTtlMs });
          }
          return data;
        } catch (error) {
          lastError = error;
          const isAbort = error instanceof DOMException && error.name === 'AbortError';
          const isRetryable =
            error instanceof ApiError && (error.status === 0 || error.status >= 500);
          if (isAbort || !isRetryable || attempt === retries) {
            throw error;
          }
        }
      }
      throw lastError;
    } finally {
      if (canDedupe) {
        inflightRequests.delete(path);
      }
    }
  };

  const promise = execute();
  if (canDedupe) {
    inflightRequests.set(path, promise);
  }
  return promise;
}
