
import multer from "multer";
import path from "path";
import fs from "fs";

const resumeDirectory = path.resolve("uploads", "resumes");

fs.mkdirSync(resumeDirectory, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, resumeDirectory);
  },

  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${crypto.randomUUID()}.pdf`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const isPDF =
    file.mimetype === "application/pdf" &&
    path.extname(file.originalname).toLowerCase() === ".pdf";

  if (!isPDF) {
    const error = new Error("Only PDF resumes are allowed.");
    error.statusCode = 400;
    return cb(error);
  }

  cb(null, true);
};

export const uploadResume = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
    files: 1,
  },
}).single("resume");
