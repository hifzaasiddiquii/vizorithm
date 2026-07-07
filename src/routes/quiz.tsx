import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Brain, Loader2, RotateCcw, Sparkles, Check, X as XIcon } from "lucide-react";
import { runAI } from "@/lib/ai.functions";
import { CATEGORIES } from "@/lib/algorithms";
import { GlassCard, GradientButton, PageHeader } from "@/components/ui-kit";
import { Field, inputCls, selectCls } from "@/components/AITaskPage";
import { Markdown } from "@/components/Markdown";
import { recordQuiz } from "@/lib/progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/quiz")({
  head: () => ({ meta: [{ title: "AI Quiz Mode — Vizorithm" }] }),
  component: Quiz,
});

type Q = { q: string; choices: string[]; answer: number; explanation: string };

function parseQuiz(text: string): Q[] {
  const match = text.match(/```json([\s\S]*?)```/) || text.match(/```([\s\S]*?)```/);
  const raw = match ? match[1] : text;
  try {
    const arr = JSON.parse(raw.trim());
    if (Array.isArray(arr)) return arr.filter((q) => q?.q && Array.isArray(q.choices));
  } catch {
    /* fall through */
  }
  return [];
}

function Quiz() {
  const call = useServerFn(runAI);
  const [topic, setTopic] = useState("Arrays");
  const [difficulty, setDifficulty] = useState("medium");
  const [busy, setBusy] = useState(false);
  const [questions, setQuestions] = useState<Q[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [rawFallback, setRawFallback] = useState("");

  const start = async () => {
    setBusy(true); setQuestions([]); setAnswers({}); setSubmitted(false); setRawFallback("");
    try {
      const res = await call({ data: { mode: "quiz", payload: { topic, difficulty } } });
      const qs = parseQuiz(res.text);
      if (qs.length === 0) setRawFallback(res.text);
      else setQuestions(qs);
    } finally { setBusy(false); }
  };

  const submit = () => {
    setSubmitted(true);
    const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);
    recordQuiz(topic, score, questions.length);
  };

  const score = questions.reduce((s, q, i) => s + (answers[i] === q.answer ? 1 : 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Quiz"
        title="AI-generated quizzes"
        desc="Pick a topic and difficulty — Vizorithm crafts a fresh 5-question quiz with explanations."
        icon={<Brain className="h-3 w-3" />}
      />

      <GlassCard className="grid gap-4 md:grid-cols-[1fr_1fr_auto] md:items-end">
        <Field label="Topic">
          <select className={selectCls} value={topic} onChange={(e) => setTopic(e.target.value)}>
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>
        <Field label="Difficulty">
          <select className={selectCls} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </Field>
        <GradientButton onClick={start} disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {busy ? "Generating…" : questions.length ? "New quiz" : "Start quiz"}
        </GradientButton>
      </GlassCard>

      {rawFallback && (
        <GlassCard>
          <p className="mb-2 text-xs text-muted-foreground">AI returned unstructured output:</p>
          <Markdown text={rawFallback} />
        </GlassCard>
      )}

      {questions.length > 0 && (
        <div className="space-y-4">
          {questions.map((q, i) => {
            const chosen = answers[i];
            return (
              <GlassCard key={i}>
                <div className="mb-3 flex items-start gap-3">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
                    {i + 1}
                  </div>
                  <div className="text-sm font-medium leading-relaxed">{q.q}</div>
                </div>
                <div className="grid gap-2">
                  {q.choices.map((c, ci) => {
                    const correct = submitted && ci === q.answer;
                    const wrong = submitted && chosen === ci && ci !== q.answer;
                    return (
                      <button
                        key={ci}
                        disabled={submitted}
                        onClick={() => setAnswers((a) => ({ ...a, [i]: ci }))}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-3 py-2 text-left text-sm transition",
                          chosen === ci ? "border-primary/50 bg-primary/15" : "border-white/10 bg-white/5 hover:bg-white/10",
                          correct && "border-emerald-500/60 bg-emerald-500/15",
                          wrong && "border-rose-500/60 bg-rose-500/15",
                        )}
                      >
                        <span>{c}</span>
                        {correct && <Check className="h-4 w-4 text-emerald-400" />}
                        {wrong && <XIcon className="h-4 w-4 text-rose-400" />}
                      </button>
                    );
                  })}
                </div>
                {submitted && (
                  <div className="mt-3 rounded-lg border border-white/10 bg-white/5 p-3 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Explanation:</span> {q.explanation}
                  </div>
                )}
              </GlassCard>
            );
          })}

          <GlassCard className="flex flex-wrap items-center justify-between gap-3">
            {submitted ? (
              <>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Your score</div>
                  <div className="text-2xl font-bold">
                    {score} / {questions.length}
                    <span className="ml-2 text-sm text-muted-foreground">
                      ({Math.round((score / questions.length) * 100)}%)
                    </span>
                  </div>
                </div>
                <button
                  onClick={start}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" /> Try another quiz
                </button>
              </>
            ) : (
              <GradientButton
                onClick={submit}
                disabled={Object.keys(answers).length < questions.length}
                className="ml-auto"
              >
                Submit quiz
              </GradientButton>
            )}
          </GlassCard>
        </div>
      )}
    </div>
  );
}
