import prisma from "../config/prisma.js";
import { sendSuccess, sendError } from "../utils/response.js";

// // ─── Place Order ──────────────────────────────────────

// export const placeOrder = async (req, res) => {
//   try {
//     const { branchId, addressId, orderType, promoCode, notes, items } =
//       req.body;

//     const userId = req.user.id;

//     // Validate items
//     if (!items || items.length === 0) {
//       return sendError(res, "Order must have at least one item", 400);
//     }

//     if (!orderType) {
//       return sendError(res, "Order type is required", 400);
//     }

//     // Validate delivery requires address
//     if (orderType === "DELIVERY" && !addressId) {
//       return sendError(res, "Delivery orders require an address", 400);
//     }

//     // Fetch all products from DB
//     const productIds = items.map((i) => i.productId);

//     const products = await prisma.product.findMany({
//       where: {
//         id: { in: productIds },
//         isAvailable: true,
//       },
//     });

//     if (products.length !== items.length) {
//       return sendError(res, "One or more products are unavailable", 400);
//     }

//     // Calculate subtotal
//     let subtotal = 0;
//     const orderItems = items.map((item) => {
//       const product = products.find((p) => p.id === item.productId);
//       const unitPrice = parseFloat(product.price);
//       const totalPrice = unitPrice * item.quantity;
//       subtotal += totalPrice;

//       return {
//         productId: item.productId,
//         quantity: item.quantity,
//         unitPrice,
//         totalPrice,
//       };
//     });

//     // Delivery fee
//     const deliveryFee = orderType === "DELIVERY" ? 150 : 0;

//     // Promo code logic
//     let discount = 0;
//     let promoCodeId = null;

//     if (promoCode) {
//       const promo = await prisma.promoCode.findUnique({
//         where: { code: promoCode },
//       });

//       if (!promo || !promo.isActive) {
//         return sendError(res, "Invalid or expired promo code", 400);
//       }

//       if (promo.expiresAt && promo.expiresAt < new Date()) {
//         return sendError(res, "Promo code has expired", 400);
//       }

//       if (promo.maxUses && promo.usedCount >= promo.maxUses) {
//         return sendError(res, "Promo code usage limit reached", 400);
//       }

//       if (promo.minOrderValue && subtotal < parseFloat(promo.minOrderValue)) {
//         return sendError(
//           res,
//           `Minimum order value for this promo is ${promo.minOrderValue}`,
//           400,
//         );
//       }

//       if (promo.discountType === "PERCENTAGE") {
//         discount = (subtotal * parseFloat(promo.discountValue)) / 100;
//       } else {
//         discount = parseFloat(promo.discountValue);
//       }

//       promoCodeId = promo.id;

//       // Increment used count
//       await prisma.promoCode.update({
//         where: { id: promo.id },
//         data: { usedCount: { increment: 1 } },
//       });
//     }

//     const total = subtotal + deliveryFee - discount;

//     // Create order
//     const order = await prisma.order.create({
//       data: {
//         userId,
//         branchId: branchId ? parseInt(branchId) : null,
//         addressId: addressId ? parseInt(addressId) : null,
//         promoCodeId,
//         orderType,
//         notes,
//         subtotal,
//         discount,
//         deliveryFee,
//         total,
//         items: {
//           create: orderItems,
//         },
//       },
//       include: {
//         items: {
//           include: {
//             product: {
//               select: { id: true, name: true, image: true },
//             },
//           },
//         },
//         address: true,
//         branch: true,
//       },
//     });

//     return sendSuccess(res, order, "Order placed successfully", 201);
//   } catch (err) {
//     console.error(err);
//     return sendError(res, "Failed to place order");
//   }
// };

// // ─── Get My Orders ────────────────────────────────────

// export const getMyOrders = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const orders = await prisma.order.findMany({
//       where: { userId },
//       orderBy: { createdAt: "desc" },
//       include: {
//         items: {
//           include: {
//             product: {
//               select: { id: true, name: true, image: true },
//             },
//           },
//         },
//         branch: { select: { id: true, name: true } },
//         review: true,
//       },
//     });

//     return sendSuccess(res, orders);
//   } catch (err) {
//     console.error(err);
//     return sendError(res, "Failed to fetch orders");
//   }
// };

// // ─── Get Single Order ─────────────────────────────────

// export const getOrderById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const userId = req.user.id;

//     const order = await prisma.order.findFirst({
//       where: {
//         id: parseInt(id),
//         userId,
//       },
//       include: {
//         items: {
//           include: {
//             product: {
//               select: { id: true, name: true, image: true, price: true },
//             },
//           },
//         },
//         address: true,
//         branch: true,
//         promoCode: {
//           select: { code: true, discountType: true, discountValue: true },
//         },
//         review: true,
//       },
//     });

//     if (!order) {
//       return sendError(res, "Order not found", 404);
//     }

//     return sendSuccess(res, order);
//   } catch (err) {
//     console.error(err);
//     return sendError(res, "Failed to fetch order");
//   }
// };

// // ─── Get All Orders (Admin) ───────────────────────────

// export const getAllOrders = async (req, res) => {
//   try {
//     const { status, page = 1, limit = 20 } = req.query;

//     const where = {};
//     if (status) where.orderStatus = status;

//     const skip = (parseInt(page) - 1) * parseInt(limit);

//     const [orders, total] = await Promise.all([
//       prisma.order.findMany({
//         where,
//         skip,
//         take: parseInt(limit),
//         orderBy: { createdAt: "desc" },
//         include: {
//           user: { select: { id: true, name: true, email: true, phone: true } },
//           items: {
//             include: {
//               product: { select: { id: true, name: true } },
//             },
//           },
//           branch: { select: { id: true, name: true } },
//           address: true,
//         },
//       }),
//       prisma.order.count({ where }),
//     ]);

//     return sendSuccess(res, {
//       orders,
//       pagination: {
//         total,
//         page: parseInt(page),
//         limit: parseInt(limit),
//         totalPages: Math.ceil(total / parseInt(limit)),
//       },
//     });
//   } catch (err) {
//     console.error(err);
//     return sendError(res, "Failed to fetch orders");
//   }
// };

// // ─── Update Order Status (Admin) ──────────────────────

// export const updateOrderStatus = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { orderStatus, paymentStatus } = req.body;

//     const order = await prisma.order.update({
//       where: { id: parseInt(id) },
//       data: {
//         orderStatus: orderStatus || undefined,
//         paymentStatus: paymentStatus || undefined,
//       },
//     });

//     return sendSuccess(res, order, "Order status updated");
//   } catch (err) {
//     console.error(err);
//     return sendError(res, "Failed to update order status");
//   }
// };

import path from "path";
import {
  generateOrderReportPdf,
  generatePaymentReportPdf,
} from "../services/Orderreportpdf.service.js";
import { sendPdfReportToOwner } from "../services/whatsapp.service.js";

// Generates both per-order PDFs and pushes them to the owner's WhatsApp.
// Called fire-and-forget from placeOrder so a slow/failed WhatsApp call
// never delays or breaks the customer's checkout response.
async function generateAndSendOrderReports(order) {
  try {
    const orderReportPath = await generateOrderReportPdf(order);
    const paymentReportPath = await generatePaymentReportPdf(order);

    await sendPdfReportToOwner(
      orderReportPath,
      path.basename(orderReportPath),
      `New order #${order.id} — ${order.orderType} — ${order.user?.name ?? "Customer"}`,
    );

    await sendPdfReportToOwner(
      paymentReportPath,
      path.basename(paymentReportPath),
      `Payment report for order #${order.id} (${order.paymentStatus})`,
    );

    console.log(`[orderReports] Sent order #${order.id} reports to WhatsApp.`);
  } catch (err) {
    // Never throw from here — this must not affect the order that was
    // already saved to the database.
    console.error(`[orderReports] Failed for order #${order.id}:`, err.message);
  }
}

// ─── Place Order ──────────────────────────────────────

export const placeOrder = async (req, res) => {
  try {
    const { branchId, addressId, orderType, promoCode, notes, items } =
      req.body;

    const userId = req.user.id;

    // Validate items
    if (!items || items.length === 0) {
      return sendError(res, "Order must have at least one item", 400);
    }

    if (!orderType) {
      return sendError(res, "Order type is required", 400);
    }

    // Validate delivery requires address
    if (orderType === "DELIVERY" && !addressId) {
      return sendError(res, "Delivery orders require an address", 400);
    }

    // Fetch all products from DB
    const productIds = items.map((i) => i.productId);

    const products = await prisma.product.findMany({
      where: {
        id: { in: productIds },
        isAvailable: true,
      },
    });

    if (products.length !== items.length) {
      return sendError(res, "One or more products are unavailable", 400);
    }

    // Calculate subtotal
    let subtotal = 0;
    const orderItems = items.map((item) => {
      const product = products.find((p) => p.id === item.productId);
      const unitPrice = parseFloat(product.price);
      const totalPrice = unitPrice * item.quantity;
      subtotal += totalPrice;

      return {
        productId: item.productId,
        quantity: item.quantity,
        unitPrice,
        totalPrice,
      };
    });

    // Delivery fee
    const deliveryFee = orderType === "DELIVERY" ? 150 : 0;

    // Promo code logic
    let discount = 0;
    let promoCodeId = null;

    if (promoCode) {
      const promo = await prisma.promoCode.findUnique({
        where: { code: promoCode },
      });

      if (!promo || !promo.isActive) {
        return sendError(res, "Invalid or expired promo code", 400);
      }

      if (promo.expiresAt && promo.expiresAt < new Date()) {
        return sendError(res, "Promo code has expired", 400);
      }

      if (promo.maxUses && promo.usedCount >= promo.maxUses) {
        return sendError(res, "Promo code usage limit reached", 400);
      }

      if (promo.minOrderValue && subtotal < parseFloat(promo.minOrderValue)) {
        return sendError(
          res,
          `Minimum order value for this promo is ${promo.minOrderValue}`,
          400,
        );
      }

      if (promo.discountType === "PERCENTAGE") {
        discount = (subtotal * parseFloat(promo.discountValue)) / 100;
      } else {
        discount = parseFloat(promo.discountValue);
      }

      promoCodeId = promo.id;

      // Increment used count
      await prisma.promoCode.update({
        where: { id: promo.id },
        data: { usedCount: { increment: 1 } },
      });
    }

    const total = subtotal + deliveryFee - discount;

    // Create order
    const order = await prisma.order.create({
      data: {
        userId,
        branchId: branchId ? parseInt(branchId) : null,
        addressId: addressId ? parseInt(addressId) : null,
        promoCodeId,
        orderType,
        notes,
        subtotal,
        discount,
        deliveryFee,
        total,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, image: true },
            },
          },
        },
        user: {
          select: { id: true, name: true, email: true, phone: true },
        },
        address: true,
        branch: true,
      },
    });

    // Fire-and-forget — do NOT await. The customer should get their
    // "order placed" response immediately; report generation + the
    // WhatsApp API round-trip happen in the background.
    generateAndSendOrderReports(order);

    return sendSuccess(res, order, "Order placed successfully", 201);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to place order");
  }
};

// ─── Get My Orders ────────────────────────────────────

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await prisma.order.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, image: true },
            },
          },
        },
        branch: { select: { id: true, name: true } },
        review: true,
      },
    });

    return sendSuccess(res, orders);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch orders");
  }
};

// ─── Get Single Order ─────────────────────────────────

export const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const order = await prisma.order.findFirst({
      where: {
        id: parseInt(id),
        userId,
      },
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, image: true, price: true },
            },
          },
        },
        address: true,
        branch: true,
        promoCode: {
          select: { code: true, discountType: true, discountValue: true },
        },
        review: true,
      },
    });

    if (!order) {
      return sendError(res, "Order not found", 404);
    }

    return sendSuccess(res, order);
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch order");
  }
};

// ─── Get All Orders (Admin) ───────────────────────────

export const getAllOrders = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;

    const where = {};
    if (status) where.orderStatus = status;

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { createdAt: "desc" },
        include: {
          user: { select: { id: true, name: true, email: true, phone: true } },
          items: {
            include: {
              product: { select: { id: true, name: true } },
            },
          },
          branch: { select: { id: true, name: true } },
          address: true,
        },
      }),
      prisma.order.count({ where }),
    ]);

    return sendSuccess(res, {
      orders,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to fetch orders");
  }
};

// ─── Update Order Status (Admin) ──────────────────────

export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { orderStatus, paymentStatus } = req.body;

    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: {
        orderStatus: orderStatus || undefined,
        paymentStatus: paymentStatus || undefined,
      },
    });

    return sendSuccess(res, order, "Order status updated");
  } catch (err) {
    console.error(err);
    return sendError(res, "Failed to update order status");
  }
};
