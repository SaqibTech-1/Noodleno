// src/services/reportPdf.service.js
//
// Builds a sales report PDF for a given date range, pulling data from
// PostgreSQL via Prisma. Uses pdfkit (npm i pdfkit) — pure JS, no native
// binaries, works fine on most hosts (Render, Railway, VPS, etc.).

import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const REPORTS_DIR = path.resolve("reports");
if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

/**
 * Fetch the data needed for the report from the DB.
 * Defaults to "today" if no range is given.
 */
async function getReportData(startDate, endDate) {
  const orders = await prisma.order.findMany({
    where: {
      createdAt: { gte: startDate, lte: endDate },
    },
    include: {
      items: { include: { product: true } },
      branch: true,
      user: true,
    },
    orderBy: { createdAt: "asc" },
  });

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, o) => sum + parseFloat(o.total), 0);
  const totalDiscount = orders.reduce(
    (sum, o) => sum + parseFloat(o.discount),
    0,
  );
  const paidOrders = orders.filter((o) => o.paymentStatus === "PAID").length;
  const cancelledOrders = orders.filter(
    (o) => o.orderStatus === "CANCELLED",
  ).length;

  // Top products by quantity sold
  const productTally = {};
  for (const order of orders) {
    for (const item of order.items) {
      const name = item.product?.name ?? `Product #${item.productId}`;
      if (!productTally[name]) productTally[name] = { qty: 0, revenue: 0 };
      productTally[name].qty += item.quantity;
      productTally[name].revenue += parseFloat(item.totalPrice);
    }
  }
  const topProducts = Object.entries(productTally)
    .sort((a, b) => b[1].qty - a[1].qty)
    .slice(0, 10);

  // Revenue by branch
  const branchTally = {};
  for (const order of orders) {
    const name = order.branch?.name ?? "Unassigned";
    branchTally[name] = (branchTally[name] ?? 0) + parseFloat(order.total);
  }

  return {
    orders,
    totalOrders,
    totalRevenue,
    totalDiscount,
    paidOrders,
    cancelledOrders,
    topProducts,
    branchTally,
  };
}

function money(n) {
  return `Rs. ${Number(n).toFixed(2)}`;
}

/**
 * Generates a PDF sales report and returns the absolute file path.
 *
 * @param {Date} startDate
 * @param {Date} endDate
 * @param {string} label - e.g. "Daily Report" or "Weekly Report"
 */
export async function generateSalesReportPdf(
  startDate,
  endDate,
  label = "Sales Report",
) {
  const data = await getReportData(startDate, endDate);

  const fileName = `report-${startDate.toISOString().slice(0, 10)}.pdf`;
  const filePath = path.join(REPORTS_DIR, fileName);

  const doc = new PDFDocument({ margin: 50, size: "A4" });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  // ── Header ──────────────────────────────────────────
  doc
    .fontSize(20)
    .fillColor("#B91C1C")
    .text("Cheexaee Chinese", { align: "left" })
    .fontSize(14)
    .fillColor("#000")
    .text(label, { align: "left" })
    .fontSize(10)
    .fillColor("#555")
    .text(`Period: ${startDate.toDateString()} — ${endDate.toDateString()}`, {
      align: "left",
    })
    .moveDown(1);

  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor("#ddd").stroke();
  doc.moveDown(1);

  // ── Summary ─────────────────────────────────────────
  doc.fontSize(13).fillColor("#000").text("Summary", { underline: true });
  doc.moveDown(0.5);
  doc.fontSize(11);
  const summaryRows = [
    ["Total Orders", data.totalOrders],
    ["Paid Orders", data.paidOrders],
    ["Cancelled Orders", data.cancelledOrders],
    ["Total Revenue", money(data.totalRevenue)],
    ["Total Discounts Given", money(data.totalDiscount)],
  ];
  summaryRows.forEach(([k, v]) => {
    doc
      .text(`${k}: `, { continued: true })
      .font("Helvetica-Bold")
      .text(`${v}`)
      .font("Helvetica");
  });
  doc.moveDown(1);

  // ── Revenue by Branch ───────────────────────────────
  doc.fontSize(13).text("Revenue by Branch", { underline: true });
  doc.moveDown(0.5);
  doc.fontSize(11);
  if (Object.keys(data.branchTally).length === 0) {
    doc.text("No orders in this period.");
  } else {
    Object.entries(data.branchTally).forEach(([branch, revenue]) => {
      doc.text(`${branch}: ${money(revenue)}`);
    });
  }
  doc.moveDown(1);

  // ── Top Products ────────────────────────────────────
  doc.fontSize(13).text("Top Products", { underline: true });
  doc.moveDown(0.5);
  doc.fontSize(11);
  if (data.topProducts.length === 0) {
    doc.text("No items sold in this period.");
  } else {
    data.topProducts.forEach(([name, stats], i) => {
      doc.text(
        `${i + 1}. ${name} — ${stats.qty} sold — ${money(stats.revenue)}`,
      );
    });
  }
  doc.moveDown(1);

  // ── Order Table ─────────────────────────────────────
  doc.fontSize(13).text("Order Detail", { underline: true });
  doc.moveDown(0.5);

  const tableTop = doc.y;
  const colX = {
    id: 50,
    date: 90,
    branch: 180,
    status: 280,
    payment: 370,
    total: 460,
  };

  doc.fontSize(9).font("Helvetica-Bold");
  doc.text("ID", colX.id, tableTop);
  doc.text("Date", colX.date, tableTop);
  doc.text("Branch", colX.branch, tableTop);
  doc.text("Status", colX.status, tableTop);
  doc.text("Payment", colX.payment, tableTop);
  doc.text("Total", colX.total, tableTop);
  doc.font("Helvetica");

  let y = tableTop + 16;
  doc
    .moveTo(50, y - 4)
    .lineTo(545, y - 4)
    .strokeColor("#eee")
    .stroke();

  for (const order of data.orders) {
    if (y > 750) {
      doc.addPage();
      y = 50;
    }
    doc.fontSize(9);
    doc.text(`#${order.id}`, colX.id, y);
    doc.text(order.createdAt.toISOString().slice(0, 10), colX.date, y);
    doc.text(order.branch?.name ?? "-", colX.branch, y, { width: 90 });
    doc.text(order.orderStatus, colX.status, y);
    doc.text(order.paymentStatus, colX.payment, y);
    doc.text(money(order.total), colX.total, y);
    y += 16;
  }

  // ── Footer ──────────────────────────────────────────
  doc.moveDown(2);
  doc
    .fontSize(8)
    .fillColor("#888")
    .text(
      `Generated automatically on ${new Date().toLocaleString()}`,
      50,
      undefined,
      {
        align: "center",
      },
    );

  doc.end();

  // Wait for the file to finish writing before returning
  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  return filePath;
}

/**
 * Convenience helper: build start/end Date objects for "today".
 */
export function getTodayRange() {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
}

/**
 * Convenience helper: build start/end Date objects for "this week" (Mon–Sun).
 */
export function getThisWeekRange() {
  const now = new Date();
  const day = now.getDay() || 7; // Sunday = 0 -> treat as 7
  const start = new Date(now);
  start.setDate(now.getDate() - day + 1);
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
}
