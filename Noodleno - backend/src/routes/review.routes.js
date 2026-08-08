import express from 'express'
import { addReview, getAllReviews } from '../controllers/review.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.post('/', protect, addReview)
router.get('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), getAllReviews)

export default router