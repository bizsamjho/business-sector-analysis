import { afterEach, describe, expect, it, vi } from 'vitest';
import { apiGet, clearApiCache, invalidateApiCache } from '../services/apiClient';

describe('apiClient caching, deduplication, and invalidation', () => {
  afterEach(() => {
    clearApiCache();
    vi.unstubAllGlobals();
  });

  it('deduplicates concurrent GET requests and supports prefix cache invalidation', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ status: 'ok', value: 42 }),
    });
    vi.stubGlobal('fetch', mockFetch);

    // Two concurrent requests share one network call
    const [a, b] = await Promise.all([
      apiGet<{ value: number }>('/api/sectors/banking-finance/live-metrics'),
      apiGet<{ value: number }>('/api/sectors/banking-finance/live-metrics'),
    ]);
    expect(a.value).toBe(42);
    expect(b.value).toBe(42);
    expect(mockFetch).toHaveBeenCalledTimes(1);

    // Cached repeat call hits memory
    await apiGet('/api/sectors/banking-finance/live-metrics');
    expect(mockFetch).toHaveBeenCalledTimes(1);

    // Prefix invalidation clears cache and forces refetch
    invalidateApiCache('/api/sectors/banking-finance');
    await apiGet('/api/sectors/banking-finance/live-metrics');
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });

  it('does not let an aborted StrictMode request poison a subsequent mounted call', async () => {
    const controller1 = new AbortController();
    const controller2 = new AbortController();
    const mockFetch = vi.fn((_url: string, init?: RequestInit) => {
      return new Promise((resolve, reject) => {
        if (init?.signal?.aborted) {
          reject(new DOMException('Aborted', 'AbortError'));
          return;
        }
        init?.signal?.addEventListener('abort', () => {
          reject(new DOMException('Aborted', 'AbortError'));
        });
        setTimeout(() => resolve({ ok: true, json: async () => ({ ok: true }) }), 10);
      });
    });
    vi.stubGlobal('fetch', mockFetch);

    const p1 = apiGet('/api/sectors/pharmaceuticals/content', { signal: controller1.signal });
    controller1.abort();
    await expect(p1).rejects.toThrow();

    const p2 = await apiGet<{ ok: boolean }>('/api/sectors/pharmaceuticals/content', {
      signal: controller2.signal,
    });
    expect(p2.ok).toBe(true);
    expect(mockFetch).toHaveBeenCalledTimes(2);
  });
});
