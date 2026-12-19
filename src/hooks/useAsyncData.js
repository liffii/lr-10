import { useEffect, useState } from 'react';

export function useAsyncData(load) {
  const [result, setResult] = useState({ status: 'idle', data: null, error: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setResult({ status: 'loading', data: null, error: null });

    load(controller.signal).then(data => {
      if (!controller.signal.aborted) {
        setResult({ status: 'success', data, error: null });
      }
    }).catch(error => {
      if (error.name !== 'AbortError' && !controller.signal.aborted) {
        setResult({ status: 'error', data: null, error });
      }
    });

    return () => controller.abort();
  }, [load, attempt]);

  return { ...result, retry: () => setAttempt(value => value + 1) };
}
