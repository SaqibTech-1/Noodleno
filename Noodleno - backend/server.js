import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./src/routes/auth.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import productRoutes from "./src/routes/product.routes.js";
import menuRoutes from "./src/routes/menu.routes.js";
import orderRoutes from "./src/routes/order.routes.js";
import addressRoutes from "./src/routes/address.routes.js";
import reviewRoutes from "./src/routes/review.routes.js";
import promoRoutes from "./src/routes/promo.routes.js";
import branchRoutes from "./src/routes/branch.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import newsletterRoutes from "./src/routes/newsletter.routes.js";
import contentRoutes from "./src/routes/content.routes.js";

import { notFound, errorHandler } from "./src/middlewares/error.middleware.js";
import { generalLimiter } from "./src/middlewares/rateLimit.middleware.js";
import reportRoutes from "./src/routes/report.routes.js";

dotenv.config();

const app = express();

// ─── CORS ─────────────────────────────────────────────
app.use(
  cors({
    origin: [
      "http://localhost:5173", // Vite React frontend
      "http://localhost:3000",
    ],
    credentials: true,
  }),
);

// ─── Middlewares ──────────────────────────────────────
app.use(express.json());
app.use(generalLimiter);

// ─── Routes ───────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/addresses", addressRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/promos", promoRoutes);
app.use("/api/branches", branchRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/newsletter", newsletterRoutes);
app.use("/api", contentRoutes);
app.use("/Assets", express.static("Assets"));
app.use("/api/admin/reports", reportRoutes);

// ─── Health Check ─────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    message: "CheeXaee API running ✅",
    version: "1.0.0",
    endpoints: [
      "/api/auth",
      "/api/categories",
      "/api/products",
      "/api/orders",
      "/api/addresses",
      "/api/reviews",
      "/api/promos",
      "/api/branches",
      "/api/admin",
      "/api/newsletter",
      "/api/menu",
    ],
  });
});

// ─── Error Handlers ───────────────────────────────────
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}`);
});
