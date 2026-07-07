import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  BookOpen,
  Code2,
  Brain,
  LayoutDashboard,
  ArrowRight,
  Boxes,
  Layers,
  ArrowRightLeft,
  BarChart3,
  GitBranch,
  Mic,
  Zap,
  ShieldCheck,
  Cpu,
} from "lucide-react";
import { GlassCard, GradientButton, PageHeader } from "@/components/ui-kit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vizorithm — Learn & Visualize Algorithms with AI" },
      {
        name: "description",
        content:
          "Interactive DSA visualizers plus an AI tutor for algorithms, pseudocode, quizzes and personalised learning.",
      },
    ],
  }),
  component: Index,
});

const AI_FEATURES = [
  { to: "/recommend", title: "Algorithm Recommender", desc: "Describe a problem, get the best algorithm with complexity, alternatives and pitfalls.", icon: Sparkles },
  { to: "/explain", title: "AI Explanation Engine", desc: "Adaptive explanations — from 'like I'm 10' to advanced interview level.", icon: BookOpen },
  { to: "/pseudocode", title: "Pseudocode Generator", desc: "Standard, optimised, recursive & iterative pseudocode side by side.", icon: Code2 },
  { to: "/quiz", title: "AI Quiz Mode", desc: "Auto-generated 5-question quizzes with explanations for any topic.", icon: Brain },
  { to: "/dashboard", title: "Learning Dashboard", desc: "Track streaks, mastery and quiz scores — stored on your device.", icon: LayoutDashboard },
] as const;

const VISUALIZERS = [
  { to: "/array", title: "Array", desc: "Insert, delete and index into contiguous memory.", icon: Boxes },
  { to: "/stack", title: "Stack", desc: "Push, pop and peek — visualize LIFO in action.", icon: Layers },
  { to: "/queue", title: "Queue", desc: "Enqueue and dequeue with FIFO semantics.", icon: ArrowRightLeft },
  { to: "/sorting", title: "Sorting", desc: "Watch bubble, quick, merge and more sort step-by-step.", icon: BarChart3 },
  { to: "/tree", title: "Binary Search Tree", desc: "Insert, search and traverse a live BST.", icon: GitBranch },
] as const;

const HIGHLIGHTS = [
  { icon: Zap, title: "Fast, focused UI", desc: "A calm, light interface that gets out of the way of learning." },
  { icon: Mic, title: "Voice-driven tutor", desc: "Ask questions with the mic and hear answers read aloud." },
  { icon: ShieldCheck, title: "Progress stays local", desc: "Streaks and quiz history live in your browser — no signup." },
  { icon: Cpu, title: "AI + Visualization", desc: "AI explanations paired with real interactive data structures." },
] as const;

function Index() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-white via-white to-primary/5 p-8 shadow-sm ring-1 ring-black/5 md:p-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary">
            <Sparkles className="h-3 w-3" /> AI-powered DSA platform
          </div>
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Learn algorithms{" "}
            <span className="text-gradient">visually</span>, with an AI tutor
            that speaks.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Vizorithm brings together interactive data-structure visualizers and an
            AI tutor for explanations, pseudocode, quizzes and personalised
            recommendations — all in one clean workspace.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/recommend">
              <GradientButton>
                Ask the AI tutor <ArrowRight className="h-4 w-4" />
              </GradientButton>
            </Link>
            <Link
              to="/sorting"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition hover:bg-secondary"
            >
              <BarChart3 className="h-4 w-4 text-primary" /> Try a visualizer
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((h) => {
          const Icon = h.icon;
          return (
            <div key={h.title} className="rounded-2xl border border-border bg-card p-5 shadow-sm ring-1 ring-black/5">
              <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-sm font-semibold text-foreground">{h.title}</div>
              <p className="mt-1 text-sm text-muted-foreground">{h.desc}</p>
            </div>
          );
        })}
      </section>

      {/* Visualizers */}
      <section>
        <PageHeader
          eyebrow="Visualize"
          title="Interactive data-structure visualizers"
          desc="Manipulate real arrays, stacks, queues, sorting algorithms and BSTs — every action explained as it happens."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VISUALIZERS.map((v) => {
            const Icon = v.icon;
            return (
              <Link key={v.to} to={v.to} className="group">
                <GlassCard className="h-full transition group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-indigo-500 text-primary-foreground shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{v.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{v.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Open visualizer <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* AI features */}
      <section>
        <PageHeader
          eyebrow="Learn with AI"
          title="A studio for algorithms"
          desc="Five AI surfaces working together with a floating voice assistant."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {AI_FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Link key={f.to} to={f.to} className="group">
                <GlassCard className="h-full transition group-hover:-translate-y-0.5 group-hover:border-primary/40 group-hover:shadow-md">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{f.desc}</p>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    Open <ArrowRight className="h-3 w-3 transition group-hover:translate-x-0.5" />
                  </div>
                </GlassCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary to-indigo-500 p-10 text-primary-foreground shadow-lg md:p-14">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ready to see algorithms click?
          </h2>
          <p className="mt-3 text-primary-foreground/90">
            Start with a visualizer or ask the AI tutor a question. No signup — just open a page and go.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/sorting"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition hover:bg-white/90"
            >
              Launch sorting visualizer <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/explain"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/20"
            >
              Explain an algorithm
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
