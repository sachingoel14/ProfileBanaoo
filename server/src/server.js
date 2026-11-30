import app from "./app.js";
import { env } from "./config/env.js";

const server = app.listen(env.PORT, () => {
  console.log("----------------------------------");
  console.log("🚀 ProfileAI backend started");
  console.log(`📡 Port: ${env.PORT}`);
  console.log(`🌍 Environment: ${env.NODE_ENV}`);
  console.log(`🔗 http://localhost:${env.PORT}`);
  console.log("----------------------------------");
});

process.on("SIGTERM", () => {
  console.log("SIGTERM received. Shutting down server...");

  server.close(() => {
    console.log("Server closed.");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("\nSIGINT received. Shutting down server...");

  server.close(() => {
    process.exit(0);
  });
});