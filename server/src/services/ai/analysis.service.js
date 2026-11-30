
import { generateAIText } from "./providers/gemini.provider.js";
import {
  buildResumePrompt,
  RESUME_SYSTEM_INSTRUCTION,
} from "./prompt.service.js";
import { profileSchema } from "../schemas/profile.schema.js";

function extractJSON(rawText) {
  if (!rawText || typeof rawText !== "string") {
    throw new Error("AI returned an empty or invalid response.");
  }

  // Remove Markdown code fences if the AI accidentally includes them.
  const cleanedText = rawText
    .replace(/```json\s*/i, "")
    .replace(/```\s*/g, "")
    .trim();

  try {
    return JSON.parse(cleanedText);
  } catch {
    // Fallback: locate the JSON object in the response.
    const startIndex = cleanedText.indexOf("{");
    const endIndex = cleanedText.lastIndexOf("}");

    if (startIndex === -1 || endIndex === -1 || endIndex <= startIndex) {
      throw new Error("AI response did not contain a valid JSON object.");
    }

    const jsonString = cleanedText.slice(startIndex, endIndex + 1);

    try {
      return JSON.parse(jsonString);
    } catch {
      throw new Error("AI returned malformed JSON.");
    }
  }
}


function normalizeProfile(profile) {
  return {
    ...profile,

    // Normalize personal profile URLs
    profile: {
      ...profile.profile,
      website: profile.profile?.website ?? null,

      socialLinks: (profile.profile?.socialLinks || [])
        .filter((link) => link.url && link.url.trim() !== "")
        .map((link) => ({
          ...link,
          platform: link.platform || "Other",
          url: link.url.trim(),
        })),
    },

    // Normalize experience field variations
    experience: (profile.experience || []).map((item) => ({
      ...item,
      role: item.role || item.title || item.position || "",
    })),

    // Normalize project URLs
    projects: (profile.projects || []).map((project) => ({
      ...project,
      liveUrl: project.liveUrl ?? null,
      sourceUrl: project.sourceUrl ?? null,
    })),

    // Normalize certification URLs
    certifications: (profile.certifications || []).map((certification) => ({
    ...certification,
    issuer: certification.issuer ?? null,
    issueDate: certification.issueDate ?? null,
    credentialUrl: certification.credentialUrl ?? null,
    })),
  };
}

export async function analyzeResume(resumeText) {
  if (!resumeText || typeof resumeText !== "string") {
    throw new Error("Resume text is required for AI analysis.");
  }

  if (resumeText.trim().length < 30) {
    throw new Error("Resume text is too short to analyze.");
  }

  console.log("[AI Analysis] Starting resume analysis...");

  // Step 1: Build the prompt
  const prompt = buildResumePrompt(resumeText);

  // Step 2: Ask Gemini to analyze the resume
  const rawResponse = await generateAIText(prompt, {
    systemInstruction: RESUME_SYSTEM_INSTRUCTION,
    temperature: 0.1,
  });

  console.log("[AI Analysis] AI response received.");

  // Step 3: Convert the AI response into a JS object
const parsedProfile = extractJSON(rawResponse);

const normalizedProfile = normalizeProfile(parsedProfile);
  console.log(
  "[AI Analysis] Experience fields:",
  parsedProfile.experience?.map((item) => ({
    keys: Object.keys(item),
    role: item.role,
    title: item.title,
    position: item.position,
  }))
);



  // Step 4: Validate the structure using Zod
  const validationResult = profileSchema.safeParse(normalizedProfile);

 if (!validationResult.success) {
  const issues = validationResult.error.issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message,
  }));

  console.error("[AI Analysis] Profile validation failed:", issues);

  const error = new Error("AI generated an invalid profile structure.");
  error.details = issues;
  throw error;
}

  console.log("[AI Analysis] Profile validated successfully.");
  

  // Return only validated data
  return validationResult.data;
}
