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
});
