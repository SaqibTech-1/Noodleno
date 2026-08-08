import express from 'express'
import {
  subscribe,
  unsubscribe,
  getSubscribers
} from '../controllers/newsletter.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.post('/subscribe', subscribe)
router.post('/unsubscribe', unsubscribe)
router.get('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), getSubscribers)

export default router