// src/controllers/report.controller.js

import path from "path";
import {
  generateSalesReportPdf,
  getTodayRange,
  getThisWeekRange,
} from "../services/reportPdf.service.js";
import {
  sendPdfReportToOwner,
  sendTemplateMessage,
} from "../services/whatsapp.service.js";
import { sendSuccess, sendError } from "../utils/response.js";

/**
 * POST /api/admin/reports/daily/send
 * Generates today's sales report and sends it to the owner's WhatsApp.
 * Call this manually from the admin dashboard ("Send today's report" button),
 * or trigger it from a cron job (see cron example in whatsapp.service.js docs).
 */
export const sendDailyReport = async (req, res) => {
  try {
    const { start, end } = getTodayRange();
    const filePath = await generateSalesReportPdf(
      start,
      end,
      "Daily Sales Report",
    );
    const filename = path.basename(filePath);

    await sendPdfReportToOwner(
      filePath,
      filename,
      `Daily sales report for ${start.toDateString()}`,
    );

    return sendSuccess(res, { filename }, "Daily report sent to WhatsApp");
  } catch (err) {
    console.error("sendDailyReport error:", err);
    return sendError(res, err.message || "Failed to send report", 500);
  }
};

/**
 * POST /api/admin/reports/weekly/send
 */
export const sendWeeklyReport = async (req, res) => {
  try {
    const { start, end } = getThisWeekRange();
    const filePath = await generateSalesReportPdf(
      start,
      end,
      "Weekly Sales Report",
    );
    const filename = path.basename(filePath);

    await sendPdfReportToOwner(
      filePath,
      filename,
      `Weekly sales report (${start.toDateString()} - ${end.toDateString()})`,
    );

    return sendSuccess(res, { filename }, "Weekly report sent to WhatsApp");
  } catch (err) {
    console.error("sendWeeklyReport error:", err);
    return sendError(res, err.message || "Failed to send report", 500);
  }
};

/**
 * POST /api/admin/reports/custom/send
 * Body: { startDate: "2025-01-01", endDate: "2025-01-07" }
 */
export const sendCustomReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.body;
    if (!startDate || !endDate) {
      return sendError(res, "startDate and endDate are required", 400);
    }

    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    const filePath = await generateSalesReportPdf(
      start,
      end,
      "Custom Sales Report",
    );
    const filename = path.basename(filePath);

    await sendPdfReportToOwner(
      filePath,
      filename,
      `Sales report: ${start.toDateString()} - ${end.toDateString()}`,
    );

    return sendSuccess(res, { filename }, "Custom report sent to WhatsApp");
  } catch (err) {
    console.error("sendCustomReport error:", err);
    return sendError(res, err.message || "Failed to send report", 500);
  }
};

/**
 * GET /api/admin/reports/daily/download
 * Just generates and returns the PDF for download in the browser —
 * useful for previewing before sending, or if you don't want WhatsApp
 * delivery for a particular report.
 */
export const downloadDailyReport = async (req, res) => {
  try {
    const { start, end } = getTodayRange();
    const filePath = await generateSalesReportPdf(
      start,
      end,
      "Daily Sales Report",
    );
    return res.download(filePath);
  } catch (err) {
    console.error("downloadDailyReport error:", err);
    return sendError(res, err.message || "Failed to generate report", 500);
  }
};

/**
 * Example: how to send the report OUTSIDE the 24h session window
 * (e.g. fully unattended nightly cron, where the owner hasn't messaged
 * your WhatsApp number recently). This requires an approved template.
 *
 * Not wired to a route — call from your cron job directly:
 *
 *   import { sendScheduledDailyReport } from "./report.controller.js";
 *   sendScheduledDailyReport();
 */
export const sendScheduledDailyReport = async () => {
  const { start, end } = getTodayRange();
  const filePath = await generateSalesReportPdf(
    start,
    end,
    "Daily Sales Report",
  );
  const filename = path.basename(filePath);

  // 1. Open the conversation window with an approved template.
  //    Replace "daily_report_ready" with your actual approved template name,
  //    and adjust the body params to match your template's placeholders.
  await sendTemplateMessage(
    process.env.WHATSAPP_OWNER_NUMBER,
    "daily_report_ready",
    "en_US",
    [start.toDateString()],
  );

  // 2. Now that the window is open, send the actual PDF document.
  await sendPdfReportToOwner(filePath, filename, "Your daily sales report");
};
