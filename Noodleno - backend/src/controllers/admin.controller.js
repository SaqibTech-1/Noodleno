import { sendSuccess, sendError } from '../utils/response.js'
import prisma from '../config/prisma.js'

export const getDashboardStats = async (req, res) => {
  try {

    // Run all queries in parallel
    const [
      totalUsers,
      totalOrders,
      totalProducts,
      totalCategories,
      totalBranches,
      pendingOrders,
      deliveredOrders,
      cancelledOrders,
      revenueResult,
      recentOrders,
      topProducts,
    ] = await Promise.all([

      // Counts
      prisma.user.count(),
      prisma.order.count(),
      prisma.product.count(),
      prisma.category.count(),
      prisma.branch.count(),

      // Order status counts
      prisma.order.count({ where: { orderStatus: 'PENDING' } }),
      prisma.order.count({ where: { orderStatus: 'DELIVERED' } }),
      prisma.order.count({ where: { orderStatus: 'CANCELLED' } }),

      // Total revenue from paid orders
      prisma.order.aggregate({
        _sum: { total: true },
        where: { paymentStatus: 'PAID' }
      }),

      // Recent 5 orders
      prisma.order.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { id: true, name: true, email: true } },
          items: {
            include: {
              product: { select: { name: true } }
            }
          }
        }
      }),

      // Top 5 selling products
      prisma.orderItem.groupBy({
        by: ['productId'],
        _sum: { quantity: true },
        orderBy: { _sum: { quantity: 'desc' } },
        take: 5
      }),
    ])

    // Get product details for top products
    const topProductIds = topProducts.map(p => p.productId)
    const topProductDetails = await prisma.product.findMany({
      where: { id: { in: topProductIds } },
      select: { id: true, name: true, price: true, image: true }
    })

    const topProductsWithDetails = topProducts.map(tp => {
      const product = topProductDetails.find(p => p.id === tp.productId)
      return {
        ...product,
        totalSold: tp._sum.quantity
      }
    })

    return sendSuccess(res, {
      overview: {
        totalUsers,
        totalOrders,
        totalProducts,
        totalCategories,
        totalBranches,
        totalRevenue: revenueResult._sum.total || 0,
      },
      orderStats: {
        pending: pendingOrders,
        delivered: deliveredOrders,
        cancelled: cancelledOrders,
      },
      recentOrders,
      topProducts: topProductsWithDetails,
    })

  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to fetch dashboard stats')
  }
}