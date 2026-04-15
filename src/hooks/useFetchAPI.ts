"use client";
import { useEffect, useState } from "react";
import { cache } from "@/lib/cache";

function useFetchAPI<T>(
  key: string,
  fetcher: (signal: AbortSignal) => Promise<T>,
) {
  const [data, setData] = useState<T | null>(() => cache.get<T>(key) ?? null);
  const [loading, setLoading] = useState(() => !cache.get<T>(key));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (cache.get<T>(key)) return;

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    fetcher(controller.signal)
      .then((result) => {
        cache.set(key, result);
        setData(result);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError(err instanceof Error ? err : new Error(String(err)));
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, [key]);

  return { data, loading, error } as const;
}

export default useFetchAPI;
