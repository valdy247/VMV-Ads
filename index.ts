import { generateText } from "ai";

async function main() {
  const { text } = await generateText({
    model: "google/gemini-2.5-flash-lite",
    prompt: "Invent a new holiday and describe its traditions.",
  });
  if (!text.trim()) throw new Error("The model returned no text.");
  console.log(text);
}

main().catch(() => {
  console.error("AI Gateway test failed. Check local configuration and permissions.");
  process.exitCode = 1;
});
