import { useCallback, useRef, useState } from 'react';

interface UseSubmitOptions {
  debounce?: number;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
  onFinally?: () => void;
}

export function useSubmit(options: UseSubmitOptions = {}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const debounceRef = useRef<NodeJS.Timeout>();
  const lastSubmitRef = useRef<number>(0);

  const { debounce = 300, onSuccess, onError, onFinally } = options;

  const submit = useCallback(
    async (
      fn: () => Promise<any>,
      options?: { skipDebounce?: boolean }
    ) => {
      // Prevent duplicate submissions
      if (!options?.skipDebounce) {
        const now = Date.now();
        if (now - lastSubmitRef.current < debounce) {
          return;
        }
        lastSubmitRef.current = now;
      }

      // Clear previous debounce timer
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }

      setLoading(true);
      setError(null);

      try {
        const result = await fn();
        onSuccess?.(result);
        return result;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        onError?.(error);
        throw error;
      } finally {
        setLoading(false);
        onFinally?.();
      }
    },
    [debounce, onSuccess, onError, onFinally]
  );

  const reset = useCallback(() => {
    setError(null);
    setLoading(false);
  }, []);

  return {
    submit,
    loading,
    error,
    reset,
  };
}
