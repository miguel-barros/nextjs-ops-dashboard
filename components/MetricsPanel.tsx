"use client";
import { useQuery } from "@tanstack/react-query";
import type { Metric } from "@/lib/metrics";

async function fetchMetrics(): Promise<Metric[]> {
  const res = await fetch("/api/metrics");
  if (!res.ok) throw new Error("Failed to fetch metrics");
  const json = (await res.json()) as { data: Metric[] };
  return json.data;
}

// client component because it needs to refetch without reloading the page
export function MetricsPanel() {
  const { data, isLoading, error } = useQuery({ queryKey: ["metrics"], queryFn: fetchMetrics });
  if (isLoading) return <p className="mt-8 text-slate-400">Loading metrics…</p>;
  if (error) return <p className="mt-8 text-red-400">Failed to load mock metrics.</p>;
  return (
    <section className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <h2 className="font-semibold">Updated via React Query</h2>
      <ul className="mt-3 space-y-1 text-slate-300">
        {data?.map((m) => <li key={m.id}>{m.label}: {m.value} {m.unit}</li>)}
      </ul>
    </section>
  );
}
