
import { GoogleGenAI } from "@google/genai";
import { env } from "../../../config/env.js";

const MAX_ATTEMPTS = 4;
const INITIAL_DELAY_MS = 2000;
const MAX_DELAY_MS = 10000;

if (!env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is missing from server/.env");
}

const ai = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,

  // Prevent requests from hanging indefinitely.
  httpOptions: {
    timeout: 60000,

    // Disable SDK retries so we control retries ourselves.
    retryOptions: {
      attempts: 1,
    },
  },
});

// Wait helper
const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

// Extract HTTP status from different SDK error formats.
function getStatusCode(error) {
  return (
    error.status ??
    error.code ??
    error.response?.status ??
    error.error?.code ??
    null
  );
}

// Only retry temporary errors.
function isRetryableError(error) {
  const status = Number(getStatusCode(error));

  return (
    [408, 429, 500, 502, 503, 504].includes(status) ||
    error.name === "TimeoutError" ||
    error.name === "AbortError"
  );
}

export async function generateAIText(prompt, options = {}) {
  const {
    systemInstruction,
    temperature = 0.2,
  } = options;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    try {
      console.log(
        `[Gemini] Request attempt ${attempt}/${MAX_ATTEMPTS}`
      );

      const response = await ai.models.generateContent({
        model: env.GEMINI_MODEL,
        contents: prompt,
        config: {
          temperature,
          ...(systemInstruction ? { systemInstruction } : {}),
        },
      });

      const text = response.text;

      if (!text || !text.trim()) {
        throw new Error("Gemini returned an empty response.");
      }

      console.log("[Gemini] Request successful.");

      return text.trim();
    } catch (error) {
      const status = getStatusCode(error);
      const retryable = isRetryableError(error);
      const isLastAttempt = attempt === MAX_ATTEMPTS;

      console.error(
        `[Gemini] Attempt ${attempt} failed. Status: ${status ?? "unknown"}.`
      );

      if (!retryable || isLastAttempt) {
        console.error("[Gemini] Request failed permanently or retries exhausted.");

        throw new Error(
          `Gemini request failed after ${attempt} attempt(s): ${
            error.message || "Unknown error"
          }`,
          { cause: error }
        );
      }

      const exponentialDelay = Math.min(
        INITIAL_DELAY_MS * 2 ** (attempt - 1),
        MAX_DELAY_MS
      );

      // Add random jitter to avoid synchronized retries.
      const jitter = Math.random() * 1000;

      const delay = exponentialDelay + jitter;

      console.log(
        `[Gemini] Retrying in ${(delay / 1000).toFixed(1)} seconds...`
      );

      await sleep(delay);
    }
  }
}
