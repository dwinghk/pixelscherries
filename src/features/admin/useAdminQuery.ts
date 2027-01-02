import { useCallback, useEffect, useRef, useState, type DependencyList } from "react";
import { useAuth } from "@/features/auth/AuthContext";
import type { ApiFetch } from "@/features/auth/api";
import { AdminApiError } from "./api";

export function useAdminQuery<T>(
  load: (apiFetch: ApiFetch, signal: AbortSignal) => Promise<T>,
  deps: DependencyList
) {
  const { apiFetch } = useAuth();
  const loadRef = useRef(load);
  loadRef.current = load;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<AdminApiError | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    setLoading(true);
    setError(null);
    const request: ApiFetch = (path, init) =>
      apiFetch(path, { ...init, signal: controller.signal });
    loadRef
      .current(request, controller.signal)
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoading(false);
      })
      .catch((caught: unknown) => {
        if (!active || controller.signal.aborted) return;
        setError(
          caught instanceof AdminApiError
            ? caught
            : new AdminApiError("network_error", 0)
        );
        setLoading(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
    // The caller supplies the query dependencies; apiFetch is stable per provider.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiFetch, reloadKey, ...deps]);

  const reload = useCallback(() => setReloadKey((key) => key + 1), []);
  return { data, loading, error, reload };
}
