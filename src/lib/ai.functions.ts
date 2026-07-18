import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";
import { DEFAULT_MODEL, getGateway } from "./ai.server";

const SYSTEM_BASE = `
You are Vizorithm AI, an expert Algorithms and Data Structures tutor.

Rules:
- Use clean Markdown.
- Use headings (##), bullet points, and fenced code blocks.
- Never use LaTeX notation such as $O(n)$ or $$...$$.
- Always write complexities as plain text like O(n), O(n^2), O(log n), O(V + E).
- Be technically accurate.
- If something depends on assumptions, explicitly say "It depends".
- Keep explanations beginner-friendly but technically correct.
`;

async function run(prompt: string, system = SYSTEM_BASE, max = 1200) {
  try {
    const gateway = getGateway();

    const { text } = await generateText({
      model: gateway(DEFAULT_MODEL),
      system,
      prompt,
      maxOutputTokens: max,
    });

    return text;
  } catch (err) {
    console.error("FULL AI ERROR:", err);
    throw err;
  }
}

const Input = z.object({
  mode: z.string(),
  payload: z.record(z.any()),
});

export const runAI = createServerFn({ method: "POST" })
  .inputValidator((v: unknown) => Input.parse(v))
  .handler(async ({ data }) => {
    const { mode, payload } = data;
    const p = payload as Record<string, string>;

    switch (mode) {
      case "recommend":
        return {
          text: await run(`
A user describes the following problem:

"${p.problem}"

Recommend the SINGLE BEST algorithm or data structure.

Format your answer exactly like this:

## Best Choice
- Algorithm:
- Reason:

## Why It Fits
- Bullet 1
- Bullet 2
- Bullet 3

## Complexity

Time Complexity
- Best:
- Average:
- Worst:

Space Complexity
- O(...)

## Alternatives
- Alternative 1 — trade-off
- Alternative 2 — trade-off
- Alternative 3 — trade-off

## When NOT to Use It
- Bullet 1
- Bullet 2

## Starter Pseudocode

\`\`\`text
...
\`\`\`

Never use LaTeX.
`),
        };

      case "explain": {
        const level = p.level || "intermediate";

        return {
          text: await run(`
Explain **${p.algorithm}** for a **${level}** learner.

Include:

## Overview

## Intuition

## Real-life Analogy

## Step-by-Step Dry Run

## Edge Cases

## Complexity

Time Complexity
- Best:
- Average:
- Worst:

Space Complexity
- O(...)

## Advantages

## Disadvantages

## Common Interview Questions

Never use LaTeX.
`),
        };
      }

      case "pseudocode":
        return {
          text: await run(`
Generate pseudocode for **${p.algorithm}**.

Return ONLY these sections:

## Standard

\`\`\`text
...
\`\`\`

## Optimized

\`\`\`text
...
\`\`\`

## Recursive

\`\`\`text
...
\`\`\`

## Iterative

\`\`\`text
...
\`\`\`

If a version does not exist, write:

N/A
`, SYSTEM_BASE, 1400),
        };

      case "quiz": {
        const topic = p.topic || "General Algorithms";
        const difficulty = p.difficulty || "medium";

        return {
          text: await run(`
Generate exactly FIVE quiz questions.

Topic:
${topic}

Difficulty:
${difficulty}

Mix:
- MCQ
- Time Complexity
- Output Prediction
- Guess the Algorithm

Return ONLY valid JSON inside one json code block.

Example:

\`\`\`json
[
 {
   "q":"...",
   "choices":["A","B","C","D"],
   "answer":0,
   "explanation":"..."
 }
]
\`\`\`

Do not write anything outside the JSON block.
`,
            "Return only valid JSON.",
            1600
          ),
        };
      }

      case "chat":
        return {
          text: await run(
            p.message,
            SYSTEM_BASE +
              `
You are the Vizorithm AI Assistant.

Keep answers under 250 words unless the user requests a detailed explanation.

Always use Markdown.

Never use LaTeX notation.
`,
            900
          ),
        };

      default:
        return {
          text: "Unknown mode.",
        };
    }
  });