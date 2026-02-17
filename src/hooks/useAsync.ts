import { useState, useEffect, useCallback, useRef } from "react";

type AsyncTaskResult<T> = {
  result: T | null;
  loading: boolean;
  error: any;
  run: () => Promise<void>;
};

export const useAsyncTask = <T = any>(
  task: () => Promise<T>,
  deps: any[] = []
): AsyncTaskResult<T> => {
  const [result, setResult] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const run = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await task();
      setResult(res);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, deps);

  useEffect(() => {
    run();
  }, [run]);

  return { result, loading, error, run };
};

// Hook useMemoAsync
type AsyncMemoResult<T> = {
  data: T | null;
  loading: boolean;
  error: any;
  refresh: () => void;
};

export const useMemoAsync = <T = any>(
  asyncFunction: () => Promise<T>,
  deps: any[] = []
): AsyncMemoResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<any>(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const memoizedFunction = useCallback(asyncFunction, deps);

  useEffect(() => {
    let cancelled = false;
    
    const executeAsync = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const result = await memoizedFunction();
        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    executeAsync();

    return () => {
      cancelled = true;
    };
  }, [memoizedFunction, refreshTrigger]);

  const refresh = useCallback(() => {
    setRefreshTrigger(prev => prev + 1);
  }, []);

  return { data, loading, error, refresh };
};

// Hook useStateAsync
type AsyncStateResult<T> = {
  value: T | null;
  loading: boolean;
  error: any;
  setValue: (newValue: T | ((prevValue: T | null) => T)) => Promise<void>;
  setValueSync: (newValue: T | ((prevValue: T | null) => T)) => void;
  reset: () => void;
};

export const useStateAsync = <T = any>(
  initialValue: T | null = null,
  asyncValidator?: (value: T) => Promise<boolean>,
  asyncSetter?: (value: T) => Promise<void>
): AsyncStateResult<T> => {
  const [value, setValueInternal] = useState<T | null>(initialValue);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);
  const initialValueRef = useRef(initialValue);

  const setValue = useCallback(async (newValue: T | ((prevValue: T | null) => T)) => {
    setLoading(true);
    setError(null);
    
    try {
      const resolvedValue = typeof newValue === 'function' 
        ? (newValue as (prevValue: T | null) => T)(value)
        : newValue;

      // Validation asynchrone optionnelle
      if (asyncValidator) {
        const isValid = await asyncValidator(resolvedValue);
        if (!isValid) {
          throw new Error('Async validation failed');
        }
      }

      // Setter asynchrone optionnel
      if (asyncSetter) {
        await asyncSetter(resolvedValue);
      }

      setValueInternal(resolvedValue);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [value, asyncValidator, asyncSetter]);

  const setValueSync = useCallback((newValue: T | ((prevValue: T | null) => T)) => {
    const resolvedValue = typeof newValue === 'function' 
      ? (newValue as (prevValue: T | null) => T)(value)
      : newValue;
    setValueInternal(resolvedValue);
  }, [value]);

  const reset = useCallback(() => {
    setValueInternal(initialValueRef.current);
    setError(null);
    setLoading(false);
  }, []);

  return { 
    value, 
    loading, 
    error, 
    setValue, 
    setValueSync, 
    reset 
  };
};
