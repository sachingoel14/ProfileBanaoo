import {
  buildResumePrompt,
  RESUME_SYSTEM_INSTRUCTION,
} from "../services/ai/prompt.service.js";

const sampleResume = `
Sachin Goyal
Software Engineer

Skills:
C++, JavaScript, React, Node.js, Erlang, MySQL

Experience:
Software Engineer at Octro Inc.
Developed multiplayer gaming applications.
Worked with C++, Cocos2d-x, Erlang/OTP.

Education:
B.Tech Computer Science
ABES Engineering College
`;

const prompt = buildResumePrompt(sampleResume);

console.log("Testing ProfileAI Resume Prompt...\n");

if (!prompt.includes(sampleResume)) {
  console.error("Resume text was not included in the prompt.");
  process.exit(1);
}

if (!prompt.includes('"experience": []')) {
  console.error("Expected JSON structure is missing.");
  process.exit(1);
}

if (!RESUME_SYSTEM_INSTRUCTION.includes("Never invent")) {
  console.error("Factual accuracy instruction is missing.");
  process.exit(1);
}

console.log("✅ Resume text injected into prompt.");
console.log("✅ JSON structure included.");
console.log("✅ Anti-hallucination instruction found.");
console.log("✅ System instruction loaded.");

console.log("\nPrompt test completed successfully.");