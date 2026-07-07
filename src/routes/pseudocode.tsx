import { createFileRoute } from "@tanstack/react-router";
import { Code2 } from "lucide-react";
import { AITaskPage, Field, inputCls } from "@/components/AITaskPage";
import { ALGORITHMS } from "@/lib/algorithms";

export const Route = createFileRoute("/pseudocode")({
  head: () => ({ meta: [{ title: "Pseudocode Generator — Vizorithm" }] }),
  component: () => (
    <AITaskPage
      eyebrow="Pseudocode"
      title="Standard, optimised, recursive & iterative"
      desc="Every algorithm, four flavours of pseudocode with a copy button."
      icon={<Code2 className="h-3 w-3" />}
      mode="pseudocode"
      submitLabel="Generate pseudocode"
      buildPayload={(f) => ({ algorithm: String(f.get("algorithm") || "") })}
      validate={(p) => (!p.algorithm.trim() ? "Choose an algorithm." : null)}
      formFields={
        <Field label="Algorithm">
          <input name="algorithm" list="algo-list" className={inputCls} placeholder="Quick Sort, BFS, Kadane's…" />
          <datalist id="algo-list">
            {ALGORITHMS.map((a) => <option key={a.slug} value={a.name} />)}
          </datalist>
        </Field>
      }
    />
  ),
});
