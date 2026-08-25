import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import { config } from "./server/config.js";
import authRoutes from "./server/routes/authRoutes.js";
import projectRoutes from "./server/routes/projectRoutes.js";
import orderRoutes from "./server/routes/orderRoutes.js";
import reviewRoutes from "./server/routes/reviewRoutes.js";
import categoryRoutes from "./server/routes/categoryRoutes.js";
import settingsRoutes from "./server/routes/settingsRoutes.js";
import adminRoutes from "./server/routes/adminRoutes.js";
import uploadRoutes from "./server/routes/uploadRoutes.js";

async function startServer() {
  const app = express();
  const PORT = config.port;

  // Middlewares
  app.use(cors());
  app.use(express.json({ limit: "20mb" }));
  app.use(express.urlencoded({ extended: true, limit: "20mb" }));

  // API Routes
  app.use("/api/auth", authRoutes);
  app.use("/api/projects", projectRoutes);
  app.use("/api/orders", orderRoutes);
  app.use("/api/reviews", reviewRoutes);
  app.use("/api/categories", categoryRoutes);
  app.use("/api/settings", settingsRoutes);
  app.use("/api/admin", adminRoutes);
  app.use("/api/upload", uploadRoutes);

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      service: "DevCraft Portfolio & Marketplace API",
      timestamp: new Date().toISOString(),
    });
  });

  // Vite middleware for development vs static build for production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, () => {
    console.log(`🚀 DevCraft Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Server startup error:", err);
});
