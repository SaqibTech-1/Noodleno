import express from 'express'
import {
  createPromo,
  getAllPromos,
  validatePromo
} from '../controllers/promo.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.post('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), createPromo)
router.get('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), getAllPromos)
router.post('/validate', protect, validatePromo)

export default router