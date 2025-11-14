import { useEffect, useState, useCallback } from 'react';

interface UseFetchOptions<T> {
  fetchFn: () => Promise<T>;
  interval?: number;
  enabled?: boolean;
}

interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
}

/**
 * Custom hook for data fetching with polling support
 * @param fetchFn - Function that returns a promise with data
 * @param interval - Optional polling interval in milliseconds
 * @param enabled - Whether fetching is enabled
 */
export function useFetch<T>({
  fetchFn,
  interval,
  enabled = true,
}: UseFetchOptions<T>): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    if (!enabled) return;

    try {
      setLoading(true);
      setError(null);
      const result = await fetchFn();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setLoading(false);
    }
  }, [fetchFn, enabled]);

  useEffect(() => {
    fetchData();

    // Set up polling if interval is provided
    if (interval && enabled) {
      const intervalId = setInterval(fetchData, interval);
      return () => clearInterval(intervalId);
    }
  }, [fetchData, interval, enabled]);

  return { data, loading, error, refetch: fetchData };
}
