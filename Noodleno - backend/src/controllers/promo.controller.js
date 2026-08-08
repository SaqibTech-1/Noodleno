import { sendSuccess, sendError } from "../utils/response.js";
import prisma from "../config/prisma.js";

// ─── Create Promo Code ────────────────────────────────

export const createPromo = async (req, res) => {
  try {
    const {
      code,
      discountType,
      discountValue,
      minOrderValue,
      maxUses,
      expiresAt,
    } = req.body;

    if (!code || !discountType || !discountValue) {
      return sendError(
        res,
        "Code, discountType and discountValue are required",
        400,
      );
    }

    const existing = await prisma.promoCode.findUnique({ where: { code } });
    if (existing) {
      return sendError(res, "Promo code already exists", 409);
    }

    const promo = await prisma.promoCode.create({
      data: {
        code,
        discountType,
        discountValue,
        minOrderValue: minOrderValue || null,
        maxUses: maxUses || null,
        expiresAt: expiresAt ? new Date(expiresAt) : null,
      },
    });

    return sendSuccess(res, promo, "Promo code created", 201);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to create promo code");
  }
};

// ─── Get All Promos (Admin) ───────────────────────────

export const getAllPromos = async (req, res) => {
  try {
    const promos = await prisma.promoCode.findMany({
      orderBy: { createdAt: "desc" },
    });

    return sendSuccess(res, promos);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch promo codes");
  }
};

// ─── Validate Promo Code ──────────────────────────────

export const validatePromo = async (req, res) => {
  try {
    const { code, orderTotal } = req.body;

    if (!code) {
      return sendError(res, "Promo code is required", 400);
    }

    const promo = await prisma.promoCode.findUnique({ where: { code } });

    if (!promo || !promo.isActive) {
      return sendError(res, "Invalid promo code", 400);
    }

    if (promo.expiresAt && promo.expiresAt < new Date()) {
      return sendError(res, "Promo code has expired", 400);
    }

    if (promo.maxUses && promo.usedCount >= promo.maxUses) {
      return sendError(res, "Promo code usage limit reached", 400);
    }

    if (promo.minOrderValue && orderTotal < parseFloat(promo.minOrderValue)) {
      return sendError(
        res,
        `Minimum order value for this promo is ${promo.minOrderValue}`,
        400,
      );
    }

    let discount = 0;
    if (promo.discountType === "PERCENTAGE") {
      discount = (orderTotal * parseFloat(promo.discountValue)) / 100;
    } else {
      discount = parseFloat(promo.discountValue);
    }

    return sendSuccess(
      res,
      {
        valid: true,
        discount,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
      },
      "Promo code is valid",
    );
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to validate promo code");
  }
};
