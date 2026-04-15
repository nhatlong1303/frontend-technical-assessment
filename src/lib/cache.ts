const STALE_TIME = 5 * 60 * 1000;

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

class Cache {
  private store = new Map<string, CacheEntry<unknown>>();

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;

    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }

    return entry.value as T;
  }

  set<T>(key: string, value: T, staleTime = STALE_TIME): void {
    this.store.set(key, {
      value,
      expiresAt: Date.now() + staleTime,
    });
  }

  clear(): void {
    this.store.clear();
  }
}

export const cache = new Cache();
