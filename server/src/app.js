import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import { notFoundHandler, errorHandler } from "./middleware/error.middleware.js";
import resumeRoutes from "./routes/resume.routes.js";
import profileRoutes from "./routes/profile.routes.js";

const app = express();

// Security headers
app.use(helmet());

// Frontend communication
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);

// Parse JSON request bodies
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// API routes
app.use("/api/health", healthRoutes);

app.use("/api/resumes", resumeRoutes);
app.use("/api/profiles", profileRoutes);

// Unknown routes
app.use(notFoundHandler);

// Central error handler (must be last)
app.use(errorHandler);

export default app;