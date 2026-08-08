import { sendSuccess, sendError } from "../utils/response.js";
import prisma from "../config/prisma.js";

// ─── Add Review ───────────────────────────────────────

export const addReview = async (req, res) => {
  try {
    const { orderId, rating, comment } = req.body;
    const userId = req.user.id;

    if (!orderId || !rating) {
      return sendError(res, "Order ID and rating are required", 400);
    }

    if (rating < 1 || rating > 5) {
      return sendError(res, "Rating must be between 1 and 5", 400);
    }

    // Check order belongs to user and is delivered
    const order = await prisma.order.findFirst({
      where: { id: parseInt(orderId), userId },
    });

    if (!order) {
      return sendError(res, "Order not found", 404);
    }

    if (order.orderStatus !== "DELIVERED") {
      return sendError(res, "You can only review delivered orders", 400);
    }

    // Check if already reviewed
    const existing = await prisma.review.findUnique({
      where: { orderId: parseInt(orderId) },
    });

    if (existing) {
      return sendError(res, "You have already reviewed this order", 409);
    }

    const review = await prisma.review.create({
      data: {
        userId,
        orderId: parseInt(orderId),
        rating: parseInt(rating),
        comment,
      },
    });

    return sendSuccess(res, review, "Review added", 201);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to add review");
  }
};

// ─── Get All Reviews (Admin) ──────────────────────────

export const getAllReviews = async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { id: true, name: true } },
        order: { select: { id: true, orderType: true, total: true } },
      },
    });

    return sendSuccess(res, reviews);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch reviews");
  }
};
