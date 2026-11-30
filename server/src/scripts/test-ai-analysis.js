
import { analyzeResume } from "../services/ai/analysis.service.js";

const sampleResume = `
Sachin Goyal
Software Engineer

Professional Summary:
Software Engineer experienced in C++, multiplayer game development,
backend systems, and real-time communication.

Skills:
C++, JavaScript, Python, React, Node.js, Erlang/OTP,
Cocos2d-x, MySQL, Git, Jenkins.

Experience:
Software Engineer at Octro Inc.
Develops and maintains multiplayer gaming applications.
Works with C++, Cocos2d-x, JavaScript, Erlang/OTP,
Android SDK and backend communication.

Education:
B.Tech in Computer Science.
ABES Engineering College.
CGPA: 8.24.
`;

async function testAIAnalysis() {
  console.log("Testing ProfileAI Resume Analysis...\n");

  try {
    const profile = await analyzeResume(sampleResume);

    console.log("\n✅ AI analysis completed.");
    console.log("✅ JSON parsing successful.");
    console.log("✅ Zod validation successful.");

    console.log("\n========== GENERATED PROFILE ==========\n");

    console.log("Name:", profile.profile.name);
    console.log("Headline:", profile.profile.headline);
    console.log("Summary:", profile.profile.summary);

    console.log("\nSkills:");
    console.log(profile.skills);

    console.log("\nExperience count:", profile.experience.length);
    console.log("Projects count:", profile.projects.length);
    console.log("Education count:", profile.education.length);
    console.log("Certifications count:", profile.certifications.length);
    console.log("Achievements count:", profile.achievements.length);

    console.log("\n========== TEST PASSED ==========");
  } catch (error) {
    console.error("\n❌ AI analysis test failed.");
    console.error("Error:", error.message);

    if (error.details) {
      console.error("\nValidation details:");
      console.error(JSON.stringify(error.details, null, 2));
    }

    process.exit(1);
  }
}

testAIAnalysis();
