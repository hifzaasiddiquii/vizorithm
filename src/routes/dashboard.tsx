import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LayoutDashboard, Flame, Trophy, Clock, Sparkles, RotateCcw } from "lucide-react";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { loadProgress, saveProgress, type Progress } from "@/lib/progress";
import { GlassCard, PageHeader } from "@/components/ui-kit";
import { ALGORITHMS } from "@/lib/algorithms";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — Vizorithm" }] }),
  component: Dashboard,
});

function Dashboard() {
  const [p, setP] = useState<Progress | null>(null);

  useEffect(() => {
    setP(loadProgress());
    const on = () => setP(loadProgress());
    window.addEventListener("vizorithm:progress", on);
    return () => window.removeEventListener("vizorithm:progress", on);
  }, []);

  const totalAlgos = ALGORITHMS.length;
  const completedPct = p ? Math.round((p.completed.length / totalAlgos) * 100) : 0;
  const avgQuiz = p && p.quizzes.length
    ? Math.round(
        (p.quizzes.reduce((s, q) => s + q.score / q.total, 0) / p.quizzes.length) * 100,
      )
    : 0;

  const quizChart = (p?.quizzes ?? [])
    .slice()
    .reverse()
    .map((q, i) => ({ x: `#${i + 1}`, score: Math.round((q.score / q.total) * 100) }));

  const reset = () => {
    if (!confirm("Reset all local progress?")) return;
    saveProgress({
      completed: [], quizzes: [], streak: { last: "", count: 0 },
      hours: 0, weak: [], strong: [],
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Dashboard"
        title="Your learning progress"
        desc="Stored locally on your device — no signup required."
        icon={<LayoutDashboard className="h-3 w-3" />}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Flame className="h-4 w-4" />} label="Streak" value={`${p?.streak.count ?? 0} days`} accent="text-amber-400" />
        <StatCard icon={<Clock className="h-4 w-4" />} label="Hours learned" value={`${p?.hours ?? 0}h`} accent="text-cyan-400" />
        <StatCard icon={<Trophy className="h-4 w-4" />} label="Avg quiz" value={`${avgQuiz}%`} accent="text-emerald-400" />
        <StatCard icon={<Sparkles className="h-4 w-4" />} label="Topics done" value={`${p?.completed.length ?? 0} / ${totalAlgos}`} accent="text-primary" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <GlassCard>
          <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">Algorithm mastery</div>
          <div className="flex items-center gap-6">
            <div className="h-40 w-40">
              <ResponsiveContainer>
                <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ v: completedPct, fill: "#c084fc" }]} startAngle={90} endAngle={-270}>
                  <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                  <RadialBar background dataKey="v" cornerRadius={12} />
                </RadialBarChart>
              </ResponsiveContainer>
            </div>
            <div>
              <div className="text-4xl font-bold">{completedPct}%</div>
              <p className="text-sm text-muted-foreground">of tracked algorithms marked complete</p>
              <button onClick={reset} className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs hover:bg-white/10">
                <RotateCcw className="h-3 w-3" /> Reset progress
              </button>
            </div>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">Recent quizzes</div>
          <div className="h-40">
            {quizChart.length ? (
              <ResponsiveContainer>
                <LineChart data={quizChart}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.08)" />
                  <XAxis dataKey="x" tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "#9ca3af", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#1c1b2b", border: "1px solid rgba(255,255,255,.1)", borderRadius: 12 }} />
                  <Line type="monotone" dataKey="score" stroke="#22d3ee" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                Take a quiz to start tracking scores.
              </div>
            )}
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">Topics</div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="mb-1 text-xs text-emerald-400">Strong</div>
            <div className="flex flex-wrap gap-2">
              {(p?.strong ?? []).length ? p!.strong.map((t) => (
                <span key={t} className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">{t}</span>
              )) : <span className="text-xs text-muted-foreground">—</span>}
            </div>
          </div>
          <div>
            <div className="mb-1 text-xs text-rose-400">Weak</div>
            <div className="flex flex-wrap gap-2">
              {(p?.weak ?? []).length ? p!.weak.map((t) => (
                <span key={t} className="rounded-full border border-rose-500/30 bg-rose-500/10 px-3 py-1 text-xs text-rose-300">{t}</span>
              )) : <span className="text-xs text-muted-foreground">—</span>}
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

function StatCard({ icon, label, value, accent }: { icon: React.ReactNode; label: string; value: string; accent: string }) {
  return (
    <GlassCard>
      <div className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 ${accent}`}>{icon}</div>
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-bold">{value}</div>
    </GlassCard>
  );
}
