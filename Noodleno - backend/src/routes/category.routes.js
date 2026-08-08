import express from 'express'
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/category.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/', getCategories)
router.post('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), createCategory)
router.put('/:id', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), updateCategory)
router.delete('/:id', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), deleteCategory)

export default router