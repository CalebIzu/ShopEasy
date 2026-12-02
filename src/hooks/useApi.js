import { useCallback, useEffect, useState } from "react";

// request: A function that receives a signal and returns a Promise
// deps: When any of these change, fetch again

export default function useApi(request, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Manually trigger another API request
  const refetch = useCallback(
    () => setReloadKey((k) => k + 1),
    []
  );

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    request(controller.signal)
      .then((result) => {
        setData(result);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    // Cancel the previous request when necessary
    return () => controller.abort();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey]);

  return {
    data,
    loading,
    error,
    refetch,
  };
}