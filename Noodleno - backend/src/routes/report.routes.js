// src/routes/report.routes.js

import express from "express";
import {
  sendDailyReport,
  sendWeeklyReport,
  sendCustomReport,
  downloadDailyReport,
} from "../controllers/report.controller.js";
// import { requireAdmin } from "../middlewares/auth.middleware.js"; // adjust to your actual export name

import { protect, restrictTo } from "../middlewares/auth.middleware.js";

const router = express.Router();

// All report routes are admin-only — wire up whatever auth middleware
// you already use for /api/admin/* routes in admin.routes.js.
router.post("/daily/send", protect, restrictTo("ADMIN", "SUPER_ADMIN"), sendDailyReport);
router.post("/weekly/send", protect, restrictTo("ADMIN", "SUPER_ADMIN"), sendWeeklyReport);
router.post("/custom/send", protect, restrictTo("ADMIN", "SUPER_ADMIN"), sendCustomReport);
router.get("/daily/download", protect, restrictTo("ADMIN", "SUPER_ADMIN"), downloadDailyReport);

export default router;
