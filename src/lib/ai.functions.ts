import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { DEFAULT_MODEL, getGateway } from "./ai.server";

const SYSTEM_BASE =
  "You are Vizorithm AI, an expert algorithms and data structures tutor. Be precise, structured, and concise. Use Markdown with clear headings, bullet points, and fenced code blocks. Never hallucinate complexities—verify or say 'depends'.";

async function run(prompt: string, system = SYSTEM_BASE, max = 1200) {
  const gateway = getGateway();
  const { text } = await generateText({
    model: gateway(DEFAULT_MODEL),
    system,
    prompt,
    maxOutputTokens: max,
  });
  return text;
}

const Input = z.object({ mode: z.string(), payload: z.record(z.any()) });

export const runAI = createServerFn({ method: "POST" })
  .inputValidator((v: unknown) => Input.parse(v))
  .handler(async ({ data }) => {
    const { mode, payload } = data;
    const p = payload as Record<string, string>;
    switch (mode) {
      case "recommend":
        return {
          text: await run(
            `A user describes their problem: "${p.problem}".
Recommend the single BEST algorithm/data structure, and give:
1. **Best algorithm** — name and one-line reason.
2. **Why it fits** — 2-3 bullets.
3. **Time & space complexity** — best/avg/worst.
4. **Alternatives** — 2-3 with a one-line trade-off each.
5. **When NOT to use it** — 2 bullets.
6. **Starter pseudocode** — short, in a fenced block.`,
          ),
        };

      case "explain": {
        const level = p.level || "intermediate";
        return {
          text: await run(
            `Explain the algorithm **${p.algorithm}** for a ${level} audience.
Include: intuition, real-life analogy, step-by-step dry run on a small example, edge cases, and complexity. Use Markdown.`,
          ),
        };
      }

      case "pseudocode":
        return {
          text: await run(
            `Produce pseudocode for **${p.algorithm}** in four sections, each in its own fenced \`\`\`text block:
### Standard\n### Optimized\n### Recursive\n### Iterative\nIf a variant is not applicable, say "N/A" for that section.`,
            SYSTEM_BASE,
            1400,
          ),
        };

      case "quiz": {
        const topic = p.topic || "General algorithms";
        const difficulty = p.difficulty || "medium";
        return {
          text: await run(
            `Generate 5 quiz questions on **${topic}** at ${difficulty} difficulty. Mix MCQ, complexity, code-output, and "guess the algorithm" formats. Return **strict JSON** in a fenced \`\`\`json block:
[{"q":"...","choices":["A","B","C","D"],"answer":0,"explanation":"..."}, ...]
No prose outside the JSON block.`,
            "You produce strict JSON quizzes. No commentary.",
            1600,
          ),
        };
      }

      case "chat":
        return {
          text: await run(
            p.message,
            SYSTEM_BASE +
              " You are the floating Vizorithm assistant. Keep responses focused (under 250 words unless asked otherwise).",
            900,
          ),
        };

      default:
        return { text: "Unknown mode." };
    }
  });
