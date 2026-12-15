import { getMetrics } from "@/lib/metrics";
import { StatCard } from "@/components/StatCard";
import { MetricsPanel } from "@/components/MetricsPanel";

export default function HomePage() {
  const metrics = getMetrics();
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-bold">Ops Dashboard (mock)</h1>
      <p className="mt-2 text-slate-400">Fictional ops view built with Next.js App Router and React Query.</p>
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {metrics.map((m) => <StatCard key={m.id} metric={m} />)}
      </section>
      <MetricsPanel />
    </main>
  );
}
