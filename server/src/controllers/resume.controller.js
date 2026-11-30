
import fs from "fs/promises";

import { extractPDFText } from "../services/pdf.service.js";
import { analyzeResume } from "../services/ai/analysis.service.js";
import { saveProfile } from "../services/profile.service.js";
import { isPDFFile, deleteFile } from "../utils/file.utils.js";

export const uploadResume = async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({
      success: false,
      message: "Please upload a resume PDF.",
    });
  }

  const filePath = req.file.path;

  try {
    // 1. Validate actual PDF file content
    const isValidPDF = await isPDFFile(filePath);

    if (!isValidPDF) {
      await deleteFile(filePath);

      return res.status(400).json({
        success: false,
        message: "The uploaded file is not a valid PDF.",
      });
    }

    // 2. Read PDF into memory
    const fileBuffer = await fs.readFile(filePath);

    // 3. Extract resume text
    const extractedData = await extractPDFText(fileBuffer);

    // 4. Reject unreadable or scanned PDFs
    if (!extractedData.text || extractedData.text.length < 30) {
      await deleteFile(filePath);

      return res.status(422).json({
        success: false,
        message:
          "No readable text was found. Please upload a text-based PDF resume.",
      });
    }

    console.log("[Resume] PDF text extracted successfully.");
    console.log("[Resume] Starting AI analysis...");

    // 5. Analyze resume using Gemini
    const profile = await analyzeResume(extractedData.text);

    console.log("[Resume] AI analysis completed successfully.");

    // 6. Save generated profile to persistent storage
    const savedProfile = await saveProfile({
      resume: {
        originalName: req.file.originalname,
        size: req.file.size,
        mimeType: req.file.mimetype,
        pageCount: extractedData.metadata.pageCount,
      },
      profile,
    });

    console.log("[Resume] Profile saved successfully.");

    // 7. Return profile and saved record information
    return res.status(201).json({
      success: true,
      message: "Resume uploaded, analyzed, and profile saved successfully.",
      data: {
        profileId: savedProfile.id,
        createdAt: savedProfile.createdAt,
        resume: savedProfile.resume,
        profile: savedProfile.profile,
      },
    });
  } catch (error) {
    await deleteFile(filePath);
    next(error);
  }
};
