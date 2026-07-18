import { createGoogleGenerativeAI } from "@ai-sdk/google";

export function getGateway() {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  return createGoogleGenerativeAI({
    apiKey,
  });
}

export const DEFAULT_MODEL = "gemini-3.1-flash-lite";