import express from 'express'
import { getDashboardStats } from '../controllers/admin.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/stats', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), getDashboardStats)

export default router