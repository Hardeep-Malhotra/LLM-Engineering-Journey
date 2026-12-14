import dns from "node:dns";

import express from "express";
import { env } from "./config/env.js";
import { connectDatabase } from "./config/database.js";
import documentRoutes from "./routes/document.routes.js";
const app = express();

// Middleware
app.use(express.json());
app.use("/api/documents", documentRoutes);

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Semantic Knowledge Base API is running!",
  });
});

// Start server
const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();

    app.listen(env.PORT, () => {
      console.log(`Server running at http://localhost:${env.PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

dns.setServers(["8.8.8.8", "1.1.1.1"]);

startServer();
