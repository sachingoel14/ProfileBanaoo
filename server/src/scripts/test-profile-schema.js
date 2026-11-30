
import {
  profileSchema,
  validateProfile,
} from "../services/schemas/profile.schema.js";

// Mock data — no AI/API call required.
const sampleProfile = {
  profile: {
    name: "Sachin Goyal",
    headline: "Software Engineer",
    summary:
      "Software engineer experienced in multiplayer systems and backend development.",
    location: "India",
    email: "sachin@example.com",
    phone: null,
    website: null,
    socialLinks: [
      {
        platform: "GitHub",
        url: "https://github.com/example",
      },
    ],
  },

  skills: {
    programmingLanguages: ["C++", "JavaScript", "Python"],
    frameworks: ["Cocos2d-x", "React"],
    libraries: [],
    backend: ["Node.js", "Erlang/OTP"],
    frontend: ["React", "Tailwind CSS"],
    databases: ["MySQL"],
    tools: ["Git", "Jenkins"],
    other: [],
  },

  experience: [
    {
      company: "Octro Inc.",
      role: "Software Engineer",
      employmentType: null,
      location: null,
      startDate: null,
      endDate: null,
      currentlyWorking: true,
      description: "Developing multiplayer gaming applications.",
      achievements: [
        "Worked on multiplayer game systems.",
      ],
      technologies: ["C++", "Erlang", "Cocos2d-x"],
    },
  ],

  projects: [
    {
      name: "ProfileAI",
      description: "AI-powered resume to portfolio generator.",
      technologies: ["React", "Node.js", "Gemini"],
      liveUrl: null,
      sourceUrl: null,
      highlights: ["Resume extraction and portfolio generation"],
    },
  ],

  education: [
    {
      institution: "ABES Engineering College",
      degree: "B.Tech",
      fieldOfStudy: "Computer Science",
      startDate: null,
      endDate: null,
      grade: "8.24 CGPA",
      description: null,
    },
  ],

  certifications: [],

  achievements: [
    {
      title: "LeetCode problem solving",
      description: "Solved 350+ programming problems.",
      date: null,
    },
  ],
};

console.log("Testing ProfileAI Profile Schema...\n");

// Test valid data
const validResult = validateProfile(sampleProfile);

if (validResult.success) {
  console.log("✅ Valid profile passed validation.");
} else {
  console.error("❌ Valid profile failed:");
  console.error(validResult.error.format());
  process.exit(1);
}

// Test invalid data
const invalidProfile = structuredClone(sampleProfile);

invalidProfile.profile.name = 12345;

const invalidResult = validateProfile(invalidProfile);

if (!invalidResult.success) {
  console.log("✅ Invalid profile correctly rejected.");
  console.log(
    "Validation issue:",
    invalidResult.error.issues[0].message
  );
} else {
  console.error("❌ Invalid profile unexpectedly passed.");
  process.exit(1);
}

// Test strict parsing
try {
  profileSchema.parse(sampleProfile);
  console.log("✅ Strict parsing test passed.");
} catch (error) {
  console.error("❌ Parsing failed:", error.message);
  process.exit(1);
}

console.log("\nProfile schema tests completed successfully.");
