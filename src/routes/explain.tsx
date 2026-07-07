import { createFileRoute } from "@tanstack/react-router";
import { BookOpen } from "lucide-react";
import { AITaskPage, Field, inputCls, selectCls } from "@/components/AITaskPage";
import { ALGORITHMS } from "@/lib/algorithms";

export const Route = createFileRoute("/explain")({
  head: () => ({ meta: [{ title: "AI Explanation Engine — Vizorithm" }] }),
  component: () => (
    <AITaskPage
      eyebrow="Explain"
      title="Explain any algorithm, your way"
      desc="Choose your level — beginner, intermediate, advanced, or 'like I'm 10'."
      icon={<BookOpen className="h-3 w-3" />}
      mode="explain"
      submitLabel="Explain it"
      buildPayload={(f) => ({
        algorithm: String(f.get("algorithm") || ""),
        level: String(f.get("level") || "intermediate"),
      })}
      validate={(p) => (!p.algorithm.trim() ? "Enter an algorithm name." : null)}
      formFields={
        <>
          <Field label="Algorithm">
            <input
              name="algorithm"
              list="algo-list"
              className={inputCls}
              placeholder="Merge Sort, Dijkstra, Kadane's…"
            />
            <datalist id="algo-list">
              {ALGORITHMS.map((a) => (
                <option key={a.slug} value={a.name} />
              ))}
            </datalist>
          </Field>
          <Field label="Audience level">
            <select name="level" className={selectCls} defaultValue="intermediate">
              <option value="a curious 10-year-old">Like I'm 10</option>
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced / interview</option>
              <option value="mathematical">Mathematical</option>
            </select>
          </Field>
        </>
      }
    />
  ),
});
