import { generateText } from "ai";

async function main() {
  const started = Date.now();
  const { text, usage } = await generateText({
    model: "google/gemini-2.5-flash-lite",
    prompt: "Invent a new holiday and describe its traditions.",
    maxOutputTokens: 256,
    maxRetries: 0,
    abortSignal: AbortSignal.timeout(30000),
  });
  if (!text.trim()) throw new Error("Empty model response");
  console.log("VMV_GATEWAY_SUCCESS " + JSON.stringify({ text, usage, durationMs: Date.now() - started }));
}
main().catch(() => {
  console.error("VMV_GATEWAY_FAILED: generation did not return text.");
  process.exitCode = 1;
});
