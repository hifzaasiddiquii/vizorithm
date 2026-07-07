import { useState, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Sparkles, Volume2 } from "lucide-react";
import { runAI } from "@/lib/ai.functions";
import { Markdown } from "./Markdown";
import { GlassCard, GradientButton, PageHeader } from "./ui-kit";
import { speak, stopSpeaking } from "@/lib/voice";
import { bumpStreak } from "@/lib/progress";

export function AITaskPage({
  eyebrow,
  title,
  desc,
  icon,
  mode,
  submitLabel = "Ask Vizorithm AI",
  formFields,
  buildPayload,
  validate,
}: {
  eyebrow: string;
  title: string;
  desc: string;
  icon?: ReactNode;
  mode: string;
  submitLabel?: string;
  formFields: ReactNode;
  buildPayload: (form: FormData) => Record<string, string>;
  validate?: (payload: Record<string, string>) => string | null;
}) {
  const call = useServerFn(runAI);
  const [text, setText] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [speaking, setSpeaking] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    const payload = buildPayload(new FormData(e.currentTarget));
    if (validate) {
      const err = validate(payload);
      if (err) { setError(err); return; }
    }
    setBusy(true);
    setText("");
    try {
      const res = await call({ data: { mode, payload } });
      setText(res.text);
      bumpStreak();
    } catch (e: any) {
      setError(e?.message || "AI request failed");
    } finally {
      setBusy(false);
    }
  };

  const toggleSpeak = () => {
    if (speaking) { stopSpeaking(); setSpeaking(false); return; }
    setSpeaking(true);
    speak(text, { onEnd: () => setSpeaking(false) });
  };

  return (
    <div className="space-y-6">
      <PageHeader eyebrow={eyebrow} title={title} desc={desc} icon={icon} />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <GlassCard as="form" onSubmit={onSubmit} className="space-y-4">
          {formFields}
          {error && <p className="text-xs text-destructive">{error}</p>}
          <GradientButton disabled={busy} type="submit" className="w-full">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
            {busy ? "Thinking…" : submitLabel}
          </GradientButton>
        </GlassCard>

        <GlassCard className="min-h-[300px]">
          {text ? (
            <>
              <div className="mb-3 flex items-center justify-between">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">AI response</div>
                <button
                  onClick={toggleSpeak}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground hover:bg-accent"
                >
                  <Volume2 className="h-3 w-3" /> {speaking ? "Stop" : "Read aloud"}
                </button>
              </div>
              <Markdown text={text} />
            </>
          ) : (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center text-muted-foreground">
              <Sparkles className="mb-3 h-8 w-8 text-primary/60" />
              <p className="text-sm">The AI response will appear here.</p>
              <p className="mt-1 text-xs opacity-70">Fill the form and hit {submitLabel}.</p>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: ReactNode;
  hint?: string;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      {children}
      {hint && <p className="mt-1 text-[11px] text-muted-foreground/70">{hint}</p>}
    </label>
  );
}

export const inputCls =
  "w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/25";
export const textareaCls = inputCls + " min-h-[140px] resize-y font-mono text-[13px] leading-relaxed";
export const selectCls = inputCls + " appearance-none";
