// src/services/whatsapp.service.js
//
// Thin wrapper around the official WhatsApp Cloud API (Meta).
// Docs: https://developers.facebook.com/docs/whatsapp/cloud-api
//
// Required .env vars:
//   WHATSAPP_TOKEN            - permanent or long-lived access token
//   WHATSAPP_PHONE_NUMBER_ID  - the "from" number's Phone Number ID (not the phone number itself)
//   WHATSAPP_OWNER_NUMBER     - destination number in international format, no "+", e.g. 923001234567
//   WHATSAPP_API_VERSION      - e.g. v21.0 (optional, defaults below)
//   PUBLIC_BASE_URL           - publicly reachable base URL of this backend (used to host the PDF link)

import fs from "fs";
import FormData from "form-data";
import fetch from "node-fetch"; // npm i node-fetch@2  (or use global fetch on Node 18+)

const API_VERSION = process.env.WHATSAPP_API_VERSION || "v21.0";
const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const TOKEN = process.env.WHATSAPP_TOKEN;
const BASE_URL = `https://graph.facebook.com/${API_VERSION}/${PHONE_NUMBER_ID}`;

function assertConfigured() {
  if (!TOKEN || !PHONE_NUMBER_ID) {
    throw new Error(
      "WhatsApp is not configured. Set WHATSAPP_TOKEN and WHATSAPP_PHONE_NUMBER_ID in .env",
    );
  }
}

/**
 * Step 1: Upload a local file (e.g. the PDF) to Meta's servers and get
 * back a media ID. Required before you can send it as a document message.
 */
export async function uploadMedia(filePath, mimeType = "application/pdf") {
  assertConfigured();

  const form = new FormData();
  form.append("file", fs.createReadStream(filePath), {
    contentType: mimeType,
  });
  form.append("messaging_product", "whatsapp");
  form.append("type", mimeType);

  const res = await fetch(`${BASE_URL}/media`, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: form,
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`WhatsApp media upload failed: ${JSON.stringify(data)}`);
  }
  return data.id; // media_id
}

/**
 * Step 2: Send the uploaded document to a destination WhatsApp number.
 *
 * IMPORTANT — the 24-hour "session window" rule:
 * WhatsApp only allows free-form messages (including documents) within
 * 24 hours of the customer's last message to you. To send the report
 * PROACTIVELY (e.g. an automated nightly cron job, with no prior message
 * from the owner), you must first send an approved "template message"
 * to open/re-open the conversation, then you can follow up with the
 * document. See sendTemplateThenDocument() below for that flow.
 */
export async function sendDocumentMessage(
  toNumber,
  mediaId,
  filename,
  caption = "",
) {
  assertConfigured();

  const res = await fetch(`${BASE_URL}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: toNumber,
      type: "document",
      document: {
        id: mediaId,
        filename,
        caption,
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`WhatsApp send failed: ${JSON.stringify(data)}`);
  }
  return data;
}

/**
 * Sends a pre-approved template message. Needed to open a conversation
 * window when you (the business) are messaging first, outside the 24h
 * window — e.g. a scheduled daily report.
 *
 * You must create and get approval for a template named e.g.
 * "daily_report_ready" in the WhatsApp Manager (Business Settings ->
 * Message Templates) before this works. A simple template body works
 * fine, e.g.:
 *   "Hi {{1}}, your {{2}} sales report for {{3}} is ready. Check WhatsApp
 *    for the PDF."
 */
export async function sendTemplateMessage(
  toNumber,
  templateName,
  languageCode,
  bodyParams = [],
) {
  assertConfigured();

  const res = await fetch(`${BASE_URL}/messages`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: toNumber,
      type: "template",
      template: {
        name: templateName,
        language: { code: languageCode },
        components: bodyParams.length
          ? [
              {
                type: "body",
                parameters: bodyParams.map((text) => ({ type: "text", text })),
              },
            ]
          : [],
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(`WhatsApp template send failed: ${JSON.stringify(data)}`);
  }
  return data;
}

/**
 * High-level helper: send a local PDF file to the owner's WhatsApp.
 * Uploads it, then sends it as a document message.
 *
 * Use this directly if you're inside a 24h session window (e.g. triggered
 * from an admin dashboard button click right after the owner messaged
 * your WhatsApp number). For unattended scheduled sends, call
 * sendTemplateMessage() first (see report.controller.js example).
 */
export async function sendPdfReportToOwner(filePath, filename, caption = "") {
  const ownerNumber = process.env.WHATSAPP_OWNER_NUMBER;
  if (!ownerNumber) {
    throw new Error("WHATSAPP_OWNER_NUMBER is not set in .env");
  }
  const mediaId = await uploadMedia(filePath, "application/pdf");
  return sendDocumentMessage(ownerNumber, mediaId, filename, caption);
}
