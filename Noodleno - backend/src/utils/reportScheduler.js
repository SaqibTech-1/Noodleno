// src/utils/reportScheduler.js
//
// Optional: schedule the daily report to send automatically every night.
// npm i node-cron
//
// Wire this up once in server.js, e.g.:
//   import { startReportScheduler } from "./src/utils/reportScheduler.js";
//   startReportScheduler();

import cron from "node-cron";
import { sendScheduledDailyReport } from "../controllers/report.controller.js";

export function startReportScheduler() {
  // Runs every day at 11:00 PM server time.
  // Cron format: minute hour day month weekday
  cron.schedule("0 23 * * *", async () => {
    console.log("[reportScheduler] Generating and sending daily report...");
    try {
      await sendScheduledDailyReport();
      console.log("[reportScheduler] Daily report sent successfully.");
    } catch (err) {
      console.error("[reportScheduler] Failed to send daily report:", err);
    }
  });

  console.log(
    "[reportScheduler] Daily WhatsApp report scheduled for 11:00 PM.",
  );
}
