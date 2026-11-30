import { Router } from "express";
import { uploadResume } from "../middleware/upload.middleware.js";
import { uploadResume as uploadResumeController } from "../controllers/resume.controller.js";

const router = Router();

router.post("/upload", uploadResume, uploadResumeController);

export default router;