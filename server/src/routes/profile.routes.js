import express from "express";
import { getProfile, getProfiles } from "../controllers/profile.controller.js";

const router = express.Router();

// GET all saved profiles
router.get("/", getProfiles);

// GET one profile by ID
router.get("/:id", getProfile);

export default router;