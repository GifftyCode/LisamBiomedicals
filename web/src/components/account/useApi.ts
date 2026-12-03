"use client";

import { useCallback, useEffect, useState } from "react";
import { api, type ApiResult } from "@/lib/api";

/** Loads one API resource, with a way to load it again */
export function useApi<T>(path: string) {
  const [result, setResult] = useState<ApiResult<T> | null>(null);
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let live = true;
    void api<T>(path).then((r) => live && setResult(r));
    return () => {
      live = false;
    };
  }, [path, version]);
  const reload = useCallback(() => {
    setResult(null);
    setVersion((v) => v + 1);
  }, []);
  return { result, reload };
}
