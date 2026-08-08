// src/services/orderReportPdf.service.js
//
// Generates two PER-ORDER PDF documents (as opposed to the existing
// reportPdf.service.js, which builds an aggregate date-range sales report):
//
//   1. generateOrderReportPdf(order)   -> full order + customer + items
//   2. generatePaymentReportPdf(order) -> payment/financial focused doc
//
// Both take a single Prisma `order` object (with items/product/user/branch/
// address included) and return the absolute path of the saved PDF.
//
// Drop this file into src/services/ alongside reportPdf.service.js.

import PDFDocument from "pdfkit";
import fs from "fs";
import path from "path";

const REPORTS_DIR = path.resolve("reports", "orders");
if (!fs.existsSync(REPORTS_DIR)) fs.mkdirSync(REPORTS_DIR, { recursive: true });

const BRAND_RED = "#B91C1C";
const TEXT_DARK = "#1a1a1a";
const TEXT_GRAY = "#666666";
const LINE_GRAY = "#e0e0e0";
const ROW_ALT = "#f8f8f8";

function money(n) {
  return `Rs. ${Number(n ?? 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtDate(d) {
  const date = d instanceof Date ? d : new Date(d);
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

// ── Shared header/footer so both docs look like a matched set ─────────

function drawHeader(doc, title, order) {
  doc
    .fontSize(20)
    .fillColor(BRAND_RED)
    .font("Helvetica-Bold")
    .text("CheeXaee Chinese", 50, 45);

  doc
    .fontSize(9)
    .fillColor(TEXT_GRAY)
    .font("Helvetica")
    .text("Authentic Chinese Cuisine", 50, 68);

  doc
    .fontSize(16)
    .fillColor(TEXT_DARK)
    .font("Helvetica-Bold")
    .text(title, 0, 45, { align: "right" });

  doc
    .fontSize(10)
    .fillColor(TEXT_GRAY)
    .font("Helvetica")
    .text(`Order #${order.id}`, 0, 68, { align: "right" })
    .text(fmtDate(order.createdAt), 0, 82, { align: "right" });

  doc
    .moveTo(50, 105)
    .lineTo(545, 105)
    .strokeColor(BRAND_RED)
    .lineWidth(1.5)
    .stroke();

  doc.moveDown(2.2);
}

function drawFooter(doc, docLabel) {
  // Kept comfortably above the A4 bottom margin (~791.89pt with a 50pt
  // margin) — pdfkit auto-inserts a blank page if a text call's computed
  // height would cross that line, even when x/y are given explicitly.
  const bottom = 745;
  doc
    .moveTo(50, bottom)
    .lineTo(545, bottom)
    .strokeColor(LINE_GRAY)
    .lineWidth(0.5)
    .stroke();
  doc
    .fontSize(8)
    .fillColor(TEXT_GRAY)
    .font("Helvetica")
    .text(
      `${docLabel} — generated automatically on ${fmtDate(new Date())}`,
      50,
      bottom + 8,
      { align: "center", width: 495, lineBreak: false },
    );
}

function sectionTitle(doc, text) {
  doc.moveDown(0.3);
  doc
    .fontSize(11)
    .fillColor(BRAND_RED)
    .font("Helvetica-Bold")
    .text(text.toUpperCase(), 50, doc.y, { characterSpacing: 0.5 });
  doc
    .moveTo(50, doc.y + 2)
    .lineTo(545, doc.y + 2)
    .strokeColor(LINE_GRAY)
    .lineWidth(0.5)
    .stroke();
  doc.moveDown(0.6);
  doc.fillColor(TEXT_DARK).font("Helvetica").fontSize(10);
}

// Two-column key/value block (label left, value right within a column)
function kv(doc, xLabel, xValue, y, label, value) {
  doc.fillColor(TEXT_GRAY).fontSize(9).text(label, xLabel, y);
  doc
    .fillColor(TEXT_DARK)
    .font("Helvetica-Bold")
    .fontSize(9)
    .text(value ?? "-", xValue, y, { width: 195 });
  doc.font("Helvetica");
}

function itemsTable(doc, order) {
  sectionTitle(doc, "Items");

  const colX = { name: 50, qty: 320, unit: 380, total: 470 };
  const tableTop = doc.y;

  doc.font("Helvetica-Bold").fontSize(9).fillColor(TEXT_GRAY);
  doc.text("ITEM", colX.name, tableTop);
  doc.text("QTY", colX.qty, tableTop, { width: 40, align: "right" });
  doc.text("UNIT PRICE", colX.unit, tableTop, { width: 80, align: "right" });
  doc.text("TOTAL", colX.total, tableTop, { width: 75, align: "right" });

  let y = tableTop + 16;
  doc.moveTo(50, y - 4).lineTo(545, y - 4).strokeColor(LINE_GRAY).stroke();

  doc.font("Helvetica").fillColor(TEXT_DARK);
  order.items.forEach((item, i) => {
    if (y > 700) {
      doc.addPage();
      y = 50;
    }
    if (i % 2 === 0) {
      doc.rect(50, y - 3, 495, 18).fill(ROW_ALT).fillColor(TEXT_DARK);
    }
    const name = item.product?.name ?? `Product #${item.productId}`;
    doc.fontSize(9);
    doc.text(name, colX.name, y, { width: 260 });
    doc.text(String(item.quantity), colX.qty, y, { width: 40, align: "right" });
    doc.text(money(item.unitPrice), colX.unit, y, { width: 80, align: "right" });
    doc.text(money(item.totalPrice), colX.total, y, { width: 75, align: "right" });
    y += 18;
  });

  doc.y = y + 6;
  doc.moveTo(50, doc.y).lineTo(545, doc.y).strokeColor(LINE_GRAY).stroke();
  doc.moveDown(0.6);
}

function totalsBlock(doc, order, opts = {}) {
  const rows = [
    ["Subtotal", money(order.subtotal)],
    ["Discount", `- ${money(order.discount)}`],
    ["Delivery Fee", money(order.deliveryFee)],
  ];
  const startY = doc.y;
  const labelX = 380,
    valueX = 470;

  doc.font("Helvetica").fontSize(9.5).fillColor(TEXT_GRAY);
  let y = startY;
  rows.forEach(([label, value]) => {
    doc.text(label, labelX, y, { width: 90 });
    doc.fillColor(TEXT_DARK).text(value, valueX, y, { width: 75, align: "right" });
    doc.fillColor(TEXT_GRAY);
    y += 16;
  });

  doc.moveTo(labelX, y + 2).lineTo(545, y + 2).strokeColor(LINE_GRAY).stroke();
  y += 8;

  const grandLabel = opts.grandLabel || "Total";
  doc
    .font("Helvetica-Bold")
    .fontSize(12)
    .fillColor(BRAND_RED)
    .text(grandLabel, labelX, y, { width: 90 })
    .text(money(order.total), valueX, y, { width: 75, align: "right" });

  doc.y = y + 24;
  doc.fillColor(TEXT_DARK).font("Helvetica");
}

// ── 1. ORDER REPORT ────────────────────────────────────────────────────
// Full picture of the order: who ordered, what, how, and current status.

export async function generateOrderReportPdf(order) {
  const fileName = `order-${order.id}-report.pdf`;
  const filePath = path.join(REPORTS_DIR, fileName);

  const doc = new PDFDocument({ margin: 50, size: "A4", bufferPages: true });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  drawHeader(doc, "Order Report", order);

  // Customer + Order info, side by side
  sectionTitle(doc, "Customer & Order Details");
  const y0 = doc.y;
  kv(doc, 50, 150, y0, "Customer Name", order.user?.name);
  kv(doc, 50, 150, y0 + 16, "Email", order.user?.email);
  kv(doc, 50, 150, y0 + 32, "Phone", order.user?.phone);
  kv(
    doc,
    50,
    150,
    y0 + 48,
    "Delivery Address",
    order.address
      ? `${order.address.label}: ${order.address.street}, ${order.address.city}`
      : "N/A",
  );

  kv(doc, 300, 420, y0, "Order Type", order.orderType);
  kv(doc, 300, 420, y0 + 16, "Order Status", order.orderStatus);
  kv(doc, 300, 420, y0 + 32, "Payment Status", order.paymentStatus);
  kv(doc, 300, 420, y0 + 48, "Branch", order.branch?.name || "N/A");

  // Address can wrap to 2 lines — measure it so long addresses never
  // collide with whatever section is drawn next.
  const addressText = order.address
    ? `${order.address.label}: ${order.address.street}, ${order.address.city}`
    : "N/A";
  const addressHeight = doc.heightOfString(addressText, { width: 195, fontSize: 9 });
  doc.y = y0 + 48 + addressHeight + 14;

  if (order.notes) {
    sectionTitle(doc, "Notes");
    doc.fontSize(9.5).fillColor(TEXT_DARK).text(order.notes, { width: 495 });
  }

  itemsTable(doc, order);
  totalsBlock(doc, order, { grandLabel: "Order Total" });

  drawFooter(doc, "Order Report");

  doc.end();
  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  return filePath;
}

// ── 2. PAYMENT REPORT ──────────────────────────────────────────────────
// Financial focus: how it was paid, status, reference, and the breakdown.
//
// NOTE: `paymentMethod`, `paymentRef` / `transactionId`, `receiptUrl`, and
// `paidAt` are NOT yet columns on the Order model in schema.prisma — the
// checkout form already collects this (see Cart.tsx: payment type, mobile/
// card fields, receipt upload) but the backend currently discards it.
// This function reads them defensively (order.paymentMethod ?? "-") so it
// works today and needs zero changes once those columns are added.

export async function generatePaymentReportPdf(order) {
  const fileName = `order-${order.id}-payment.pdf`;
  const filePath = path.join(REPORTS_DIR, fileName);

  const doc = new PDFDocument({ margin: 50, size: "A4", bufferPages: true });
  const stream = fs.createWriteStream(filePath);
  doc.pipe(stream);

  drawHeader(doc, "Payment Report", order);

  sectionTitle(doc, "Customer & Reference");
  const y0 = doc.y;
  kv(doc, 50, 150, y0, "Customer Name", order.user?.name);
  kv(doc, 50, 150, y0 + 16, "Phone", order.user?.phone);
  kv(doc, 300, 420, y0, "Order #", `#${order.id}`);
  kv(doc, 300, 420, y0 + 16, "Order Date", fmtDate(order.createdAt));
  doc.y = y0 + 40;

  sectionTitle(doc, "Payment Details");
  const y1 = doc.y;
  kv(doc, 50, 150, y1, "Payment Method", order.paymentMethod ?? "-");
  kv(doc, 50, 150, y1 + 16, "Payment Status", order.paymentStatus);
  kv(doc, 300, 420, y1, "Transaction Ref", order.paymentRef ?? order.transactionId ?? "-");
  kv(doc, 300, 420, y1 + 16, "Paid At", order.paidAt ? fmtDate(order.paidAt) : "-");
  doc.y = y1 + 40;

  if (order.receiptUrl) {
    sectionTitle(doc, "Receipt");
    doc
      .fillColor("#2563eb")
      .fontSize(9.5)
      .text(order.receiptUrl, { link: order.receiptUrl, underline: true });
    doc.fillColor(TEXT_DARK);
    doc.moveDown(0.5);
  }

  sectionTitle(doc, "Items (reference)");
  const summaryY = doc.y;
  doc.fontSize(9).fillColor(TEXT_GRAY);
  doc.text(
    order.items
      .map((it) => `${it.quantity}x ${it.product?.name ?? "Item"}`)
      .join("   •   "),
    50,
    summaryY,
    { width: 495 },
  );
  doc.moveDown(1);
  doc.fillColor(TEXT_DARK);

  sectionTitle(doc, "Amount Breakdown");
  totalsBlock(doc, order, { grandLabel: "Amount Due" });

  // Paid vs balance strip
  const paidAmount = order.paymentStatus === "PAID" ? Number(order.total) : 0;
  const balance = Number(order.total) - paidAmount;
  doc.moveDown(0.5);
  const stripY = doc.y;
  doc.fontSize(9.5).font("Helvetica").fillColor(TEXT_GRAY);
  doc.text("Amount Paid", 380, stripY, { width: 90 });
  doc
    .font("Helvetica-Bold")
    .fillColor("#15803d")
    .text(money(paidAmount), 470, stripY, { width: 75, align: "right" });

  doc.font("Helvetica").fillColor(TEXT_GRAY);
  doc.text("Balance Due", 380, stripY + 16, { width: 90 });
  doc
    .font("Helvetica-Bold")
    .fillColor(balance > 0 ? BRAND_RED : "#15803d")
    .text(money(balance), 470, stripY + 16, { width: 75, align: "right" });
  doc.y = stripY + 34;
  doc.font("Helvetica").fillColor(TEXT_DARK);

  drawFooter(doc, "Payment Report");

  doc.end();
  await new Promise((resolve, reject) => {
    stream.on("finish", resolve);
    stream.on("error", reject);
  });

  return filePath;
}