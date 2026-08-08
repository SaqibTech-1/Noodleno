import { sendSuccess, sendError } from '../utils/response.js'
import prisma from '../config/prisma.js'

// ─── Subscribe ────────────────────────────────────────

export const subscribe = async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return sendError(res, 'Email is required', 400)
    }

    const existing = await prisma.newsletter.findUnique({
      where: { email }
    })

    if (existing) {
      if (existing.isActive) {
        return sendError(res, 'Email already subscribed', 409)
      }

      // Reactivate if previously unsubscribed
      await prisma.newsletter.update({
        where: { email },
        data: { isActive: true }
      })

      return sendSuccess(res, null, 'Resubscribed successfully')
    }

    await prisma.newsletter.create({
      data: { email }
    })

    return sendSuccess(res, null, 'Subscribed successfully', 201)
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to subscribe')
  }
}

// ─── Unsubscribe ──────────────────────────────────────

export const unsubscribe = async (req, res) => {
  try {
    const { email } = req.body

    if (!email) {
      return sendError(res, 'Email is required', 400)
    }

    const existing = await prisma.newsletter.findUnique({
      where: { email }
    })

    if (!existing) {
      return sendError(res, 'Email not found', 404)
    }

    await prisma.newsletter.update({
      where: { email },
      data: { isActive: false }
    })

    return sendSuccess(res, null, 'Unsubscribed successfully')
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to unsubscribe')
  }
}

// ─── Get All Subscribers (Admin) ──────────────────────

export const getSubscribers = async (req, res) => {
  try {
    const subscribers = await prisma.newsletter.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' }
    })

    return sendSuccess(res, subscribers)
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to fetch subscribers')
  }
}