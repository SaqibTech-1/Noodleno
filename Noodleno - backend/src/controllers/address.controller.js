import { sendSuccess, sendError } from "../utils/response.js";
import prisma from "../config/prisma.js";

// ─── Get My Addresses ─────────────────────────────────

export const getMyAddresses = async (req, res) => {
  try {
    const addresses = await prisma.address.findMany({
      where: { userId: req.user.id },
      orderBy: { isDefault: "desc" },
    });

    return sendSuccess(res, addresses);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch addresses");
  }
};

// ─── Add Address ──────────────────────────────────────

export const addAddress = async (req, res) => {
  try {
    const { label, street, city, area, isDefault } = req.body;
    const userId = req.user.id;

    if (!label || !street || !city) {
      return sendError(res, "Label, street and city are required", 400);
    }

    // If setting as default, unset others first
    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.create({
      data: {
        userId,
        label,
        street,
        city,
        area,
        isDefault: isDefault || false,
      },
    });

    return sendSuccess(res, address, "Address added", 201);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to add address");
  }
};

// ─── Update Address ───────────────────────────────────

export const updateAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const { label, street, city, area, isDefault } = req.body;
    const userId = req.user.id;

    const existing = await prisma.address.findFirst({
      where: { id: parseInt(id), userId },
    });

    if (!existing) {
      return sendError(res, "Address not found", 404);
    }

    if (isDefault) {
      await prisma.address.updateMany({
        where: { userId },
        data: { isDefault: false },
      });
    }

    const address = await prisma.address.update({
      where: { id: parseInt(id) },
      data: { label, street, city, area, isDefault },
    });

    return sendSuccess(res, address, "Address updated");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to update address");
  }
};

// ─── Delete Address ───────────────────────────────────

export const deleteAddress = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const existing = await prisma.address.findFirst({
      where: { id: parseInt(id), userId },
    });

    if (!existing) {
      return sendError(res, "Address not found", 404);
    }

    await prisma.address.delete({ where: { id: parseInt(id) } });

    return sendSuccess(res, null, "Address deleted");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to delete address");
  }
};
