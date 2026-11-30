
import "dotenv/config";
import { generateAIText } from "../services/ai/providers/gemini.provider.js";

async function main() {
  console.log("Testing Gemini connection...\n");

  const response = await generateAIText(
    "Reply with exactly: ProfileAI AI connection successful.",
    {
      systemInstruction:
        "You are a concise assistant. Follow the user's instructions exactly.",
      temperature: 0,
    }
  );

  console.log("Gemini response:");
  console.log(response);
}

main().catch((error) => {
  console.error("Gemini test failed:");
  console.error(error.message);
  process.exit(1);
});
