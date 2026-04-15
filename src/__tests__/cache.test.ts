import { describe, it, expect, vi, beforeEach } from "vitest";
import { cache } from "@/lib/cache";

beforeEach(() => {
  cache.clear();
});

describe("Cache", () => {
  it("should store and retrieve a value", () => {
    cache.set("key", { name: "test" });
    expect(cache.get("key")).toEqual({ name: "test" });
  });

  it("should return undefined for missing key", () => {
    expect(cache.get("missing")).toBeUndefined();
  });

  it("should return undefined after stale time expires", () => {
    vi.useFakeTimers();

    cache.set("key", "value", 1000); // 1 second TTL
    expect(cache.get("key")).toBe("value");

    vi.advanceTimersByTime(999);
    expect(cache.get("key")).toBe("value"); // still valid

    vi.advanceTimersByTime(2);
    expect(cache.get("key")).toBeUndefined(); // expired

    vi.useRealTimers();
  });

  it("should allow custom stale time per entry", () => {
    vi.useFakeTimers();

    cache.set("short", "a", 100);
    cache.set("long", "b", 5000);

    vi.advanceTimersByTime(200);
    expect(cache.get("short")).toBeUndefined();
    expect(cache.get("long")).toBe("b");

    vi.useRealTimers();
  });

  it("should clear all entries", () => {
    cache.set("a", 1);
    cache.set("b", 2);
    cache.clear();
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("b")).toBeUndefined();
  });
});
