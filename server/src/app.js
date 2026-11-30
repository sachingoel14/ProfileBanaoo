import express from "express";
import cors from "cors";
import helmet from "helmet";

import { env } from "./config/env.js";
import healthRoutes from "./routes/health.routes.js";
import { notFoundHandler, errorHandler } from "./middleware/error.middleware.js";
import resumeRoutes from "./routes/resume.routes.js";
import profileRoutes from "./routes/profile.routes.js";

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://profile-banaoo.vercel.app",
];

app.use(helmet());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error(`CORS blocked origin: ${origin}`));
      }
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

app.use("/api/health", healthRoutes);
app.use("/api/resumes", resumeRoutes);
app.use("/api/profiles", profileRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;