import express from 'express'
import {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct
} from '../controllers/product.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/', getProducts)
router.get('/:slug', getProductBySlug)
router.post('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), createProduct)
router.put('/:id', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), updateProduct)
router.delete('/:id', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), deleteProduct)

export default router