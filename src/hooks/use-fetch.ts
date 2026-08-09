import { useEffect, useState, useCallback, useRef } from 'react';

export interface UseFetchOptions<T> {
  initialData?: T;
  onError?: (error: Error) => void;
  onSuccess?: (data: T) => void;
  retries?: number;
  retryDelay?: number;
  cacheTime?: number; // milliseconds
}

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

const fetchCache = new Map<string, CacheEntry<any>>();

export function useFetch<T>(
  url: string,
  options: UseFetchOptions<T> = {}
): {
  data: T | undefined;
  loading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
} {
  const [data, setData] = useState<T | undefined>(options.initialData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const retryCountRef = useRef(0);

  const {
    onError,
    onSuccess,
    retries = 3,
    retryDelay = 1000,
    cacheTime = 5 * 60 * 1000, // 5 minutes default
  } = options;

  const fetchData = useCallback(async () => {
    // Check cache first
    const cached = fetchCache.get(url);
    if (cached && Date.now() - cached.timestamp < cacheTime) {
      setData(cached.data);
      return;
    }

    setLoading(true);
    setError(null);

    let lastError: Error | null = null;

    for (let attempt = 0; attempt < retries; attempt++) {
      try {
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const result = await response.json();

        // Handle API response structure
        const responseData = result.success ? result.data : result;
        setData(responseData);
        onSuccess?.(responseData);

        // Cache the result
        fetchCache.set(url, {
          data: responseData,
          timestamp: Date.now(),
        });

        setLoading(false);
        retryCountRef.current = 0;
        return;
      } catch (err) {
        lastError = err instanceof Error ? err : new Error(String(err));

        if (attempt < retries - 1) {
          // Wait before retrying
          await new Promise((resolve) =>
            setTimeout(resolve, retryDelay * Math.pow(2, attempt)) // Exponential backoff
          );
        }
      }
    }

    if (lastError) {
      setError(lastError);
      onError?.(lastError);
    }
    setLoading(false);
  }, [url, onError, onSuccess, retries, retryDelay, cacheTime]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const refetch = useCallback(async () => {
    // Clear cache for this URL
    fetchCache.delete(url);
    await fetchData();
  }, [url, fetchData]);

  return { data, loading, error, refetch };
}

/**
 * Clear fetch cache
 */
export function clearFetchCache(url?: string) {
  if (url) {
    fetchCache.delete(url);
  } else {
    fetchCache.clear();
  }
}
