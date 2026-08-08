import { sendSuccess, sendError } from "../utils/response.js";
import prisma from "../config/prisma.js";

// ─── Get All Branches ─────────────────────────────────

export const getBranches = async (req, res) => {
  try {
    const branches = await prisma.branch.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        _count: { select: { orders: true } },
      },
    });

    return sendSuccess(res, branches);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch branches");
  }
};

// ─── Get Single Branch ────────────────────────────────

export const getBranchById = async (req, res) => {
  try {
    const { id } = req.params;

    const branch = await prisma.branch.findUnique({
      where: { id: parseInt(id) },
      include: {
        _count: { select: { orders: true } },
      },
    });

    if (!branch) {
      return sendError(res, "Branch not found", 404);
    }

    return sendSuccess(res, branch);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch branch");
  }
};

// ─── Create Branch ────────────────────────────────────

export const createBranch = async (req, res) => {
  try {
    const {
      name,
      address,
      phone,
      openingTime,
      closingTime,
      latitude,
      longitude,
    } = req.body;

    if (!name || !address || !phone || !openingTime || !closingTime) {
      return sendError(
        res,
        "Name, address, phone, openingTime and closingTime are required",
        400,
      );
    }

    const branch = await prisma.branch.create({
      data: {
        name,
        address,
        phone,
        openingTime,
        closingTime,
        latitude: latitude || null,
        longitude: longitude || null,
      },
    });

    return sendSuccess(res, branch, "Branch created", 201);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to create branch");
  }
};

// ─── Update Branch ────────────────────────────────────

export const updateBranch = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      name,
      address,
      phone,
      openingTime,
      closingTime,
      latitude,
      longitude,
    } = req.body;

    const existing = await prisma.branch.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return sendError(res, "Branch not found", 404);
    }

    const branch = await prisma.branch.update({
      where: { id: parseInt(id) },
      data: {
        name,
        address,
        phone,
        openingTime,
        closingTime,
        latitude,
        longitude,
      },
    });

    return sendSuccess(res, branch, "Branch updated");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to update branch");
  }
};

// ─── Delete Branch ────────────────────────────────────

export const deleteBranch = async (req, res) => {
  try {
    const { id } = req.params;

    const existing = await prisma.branch.findUnique({
      where: { id: parseInt(id) },
    });

    if (!existing) {
      return sendError(res, "Branch not found", 404);
    }

    await prisma.branch.delete({
      where: { id: parseInt(id) },
    });

    return sendSuccess(res, null, "Branch deleted");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to delete branch");
  }
};
