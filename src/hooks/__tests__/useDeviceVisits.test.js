import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { resetDeviceVisitsStateForTest, useDeviceVisits } from '../useDeviceVisits.js';

describe('useDeviceVisits', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    localStorage.clear();
    resetDeviceVisitsStateForTest();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.restoreAllMocks();
  });

  it('calls /hit/ once for a first-time device, marks localStorage, and returns the count', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ value: 7 })
    });
    globalThis.fetch = fetchMock;

    const { result } = renderHook(() => useDeviceVisits());

    await waitFor(() => {
      expect(result.current.count).toBe(7);
      expect(result.current.loading).toBe(false);
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toContain('/hit/');
    expect(localStorage.getItem('jrmsu_id_maker_device_counted_v1')).toBe('1');
    expect(localStorage.getItem('jrmsu_id_maker_device_count_cache_v1')).toBe('7');
  });

  it('calls /get/ instead of /hit/ when the same device revisits so it does not double-count', async () => {
    localStorage.setItem('jrmsu_id_maker_device_counted_v1', '1');
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ value: 19 })
    });
    globalThis.fetch = fetchMock;

    const { result } = renderHook(() => useDeviceVisits());

    await waitFor(() => {
      expect(result.current.count).toBe(19);
    });

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][0]).toContain('/get/');
  });

  it('falls back to secondary counter API if primary fails and to cached value if offline', async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({ value: 42 })
      });
    globalThis.fetch = fetchMock;

    const { result } = renderHook(() => useDeviceVisits());

    await waitFor(() => {
      expect(result.current.count).toBe(42);
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);

    // Offline fallback uses cached count
    resetDeviceVisitsStateForTest();
    globalThis.fetch = vi.fn().mockRejectedValue(new Error('offline'));
    const offline = renderHook(() => useDeviceVisits());
    await waitFor(() => {
      expect(offline.result.current.loading).toBe(false);
      expect(offline.result.current.count).toBe(42);
    });
  });
});
