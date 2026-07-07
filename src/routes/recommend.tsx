import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { AITaskPage, Field, textareaCls } from "@/components/AITaskPage";

export const Route = createFileRoute("/recommend")({
  head: () => ({ meta: [{ title: "AI Algorithm Recommender — Vizorithm" }] }),
  component: () => (
    <AITaskPage
      eyebrow="Recommendation"
      title="Describe your problem, get the best algorithm"
      desc="Plain English in, algorithm plus complexity out. Includes alternatives and pitfalls."
      icon={<Sparkles className="h-3 w-3" />}
      mode="recommend"
      submitLabel="Recommend an algorithm"
      buildPayload={(f) => ({ problem: String(f.get("problem") || "") })}
      validate={(p) => (p.problem.trim().length < 4 ? "Describe your problem in a sentence." : null)}
      formFields={
        <Field label="Your problem" hint="e.g. Find the shortest path in a road network with weighted edges.">
          <textarea name="problem" className={textareaCls} placeholder="Find shortest path…" />
        </Field>
      }
    />
  ),
});
