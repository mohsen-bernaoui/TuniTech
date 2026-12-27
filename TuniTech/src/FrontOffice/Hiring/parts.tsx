import { useCallback, useEffect, useState, type ReactNode } from "react";
import { api, problem, type Stage } from "@/services/api";

export const STAGE_LABEL: Record<Stage, string> = {
  submitted: "Submitted",
  "in review": "In review",
  interview: "Interview",
  hired: "Hired",
  rejected: "Not retained",
};

const STAGE_STYLE: Record<Stage, string> = {
  submitted: "bg-slate-100 text-slate-700",
  "in review": "bg-amber-100 text-amber-800",
  interview: "bg-blue-100 text-blue-800",
  hired: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

export function StageBadge({ stage }: { stage: Stage }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${STAGE_STYLE[stage]}`}>{STAGE_LABEL[stage]}</span>;
}

export const dateTime = (iso: string) =>
  new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" });

/** Loads a list from the API and offers a way to load it again after a change. */
export function useApi<T>(path: string) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const reload = useCallback(
    () =>
      api.get<T>(path).then(
        (response) => { setData(response.data); setError(""); },
        (failure) => setError(problem(failure)),
      ),
    [path],
  );
  useEffect(() => { reload(); }, [reload]);
  return { data, error, reload };
}

export function Page({ title, intro, error, loading, children }:
  { title: string; intro: string; error: string; loading: boolean; children: ReactNode }) {
  return (
    <section className="mx-auto w-full max-w-5xl py-6">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{title}</h1>
      <p className="mb-5 text-gray-600 dark:text-gray-400">{intro}</p>
      {error && <p role="alert" className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {loading && !error ? <p role="status" className="text-gray-500">Loading…</p> : children}
    </section>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-lg border border-dashed p-8 text-center text-gray-500">{children}</p>;
}

export const card = "rounded-lg border bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800";
export const field = "rounded-md border border-gray-300 bg-white px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800";
