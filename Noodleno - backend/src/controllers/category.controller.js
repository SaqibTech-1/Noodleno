import { sendSuccess, sendError } from "../utils/response.js";
import prisma from "../config/prisma.js";

// ─── Get All Categories ───────────────────────────────

export const getCategories = async (req, res) => {
  try {
    const categories = await prisma.category.findMany({
      where: { isActive: true },
      orderBy: { createdAt: "asc" },
      include: {
        _count: { select: { products: true } },
      },
    });

    return sendSuccess(res, categories);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch categories");
  }
};

// ─── Create Category ──────────────────────────────────

export const createCategory = async (req, res) => {
  try {
    const { name, slug, image } = req.body;

    if (!name || !slug) {
      return sendError(res, "Name and slug are required", 400);
    }

    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      return sendError(res, "Slug already exists", 409);
    }

    const category = await prisma.category.create({
      data: { name, slug, image },
    });

    return sendSuccess(res, category, "Category created", 201);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to create category");
  }
};

// ─── Update Category ──────────────────────────────────

export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, slug, image, isActive } = req.body;

    const category = await prisma.category.update({
      where: { id: parseInt(id) },
      data: { name, slug, image, isActive },
    });

    return sendSuccess(res, category, "Category updated");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to update category");
  }
};

// ─── Delete Category ──────────────────────────────────

export const deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.category.delete({
      where: { id: parseInt(id) },
    });

    return sendSuccess(res, null, "Category deleted");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to delete category");
  }
};
