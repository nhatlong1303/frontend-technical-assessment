import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import useFetchAPI from "@/hooks/useFetchAPI";
import { cache } from "@/lib/cache";

beforeEach(() => {
  cache.clear();
});

describe("useFetchAPI", () => {
  it("should fetch data and store in cache", async () => {
    const mockData = [{ id: 1, name: "John" }];
    const fetcher = vi.fn().mockResolvedValue(mockData);

    const { result } = renderHook(() => useFetchAPI("test-key", fetcher));

    // Initially loading
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBeNull();

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBeNull();
    expect(fetcher).toHaveBeenCalledTimes(1);

    // Verify data is now in cache
    expect(cache.get("test-key")).toEqual(mockData);
  });

  it("should return cached data without fetching", async () => {
    const cachedData = [{ id: 2, name: "Cached" }];
    cache.set("cached-key", cachedData);

    const fetcher = vi.fn();

    const { result } = renderHook(() => useFetchAPI("cached-key", fetcher));

    // Should have data immediately, no loading
    expect(result.current.data).toEqual(cachedData);
    expect(result.current.loading).toBe(false);
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("should handle fetch errors", async () => {
    const fetcher = vi.fn().mockRejectedValue(new Error("Network error"));

    const { result } = renderHook(() => useFetchAPI("error-key", fetcher));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error?.message).toBe("Network error");
  });

  it("should ignore AbortError", async () => {
    const abortError = new DOMException("Aborted", "AbortError");
    const fetcher = vi.fn().mockRejectedValue(abortError);

    const { result } = renderHook(() => useFetchAPI("abort-key", fetcher));

    // Wait a tick for the promise to settle
    await act(async () => {
      await new Promise((r) => setTimeout(r, 0));
    });

    // AbortError should NOT set error state
    expect(result.current.error).toBeNull();
  });

  it("should pass AbortSignal to fetcher", async () => {
    const fetcher = vi.fn().mockResolvedValue([]);

    renderHook(() => useFetchAPI("signal-key", fetcher));

    expect(fetcher).toHaveBeenCalledWith(expect.any(AbortSignal));
  });

  it("should abort on unmount", async () => {
    let capturedSignal: AbortSignal | null = null;
    const fetcher = vi.fn().mockImplementation((signal: AbortSignal) => {
      capturedSignal = signal;
      return new Promise(() => {}); // never resolves
    });

    const { unmount } = renderHook(() => useFetchAPI("unmount-key", fetcher));

    expect(capturedSignal).not.toBeNull();
    expect(capturedSignal!.aborted).toBe(false);

    unmount();

    expect(capturedSignal!.aborted).toBe(true);
  });
});
