import express from 'express'
import {
  getMyAddresses,
  addAddress,
  updateAddress,
  deleteAddress
} from '../controllers/address.controller.js'
import { protect } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/', protect, getMyAddresses)
router.post('/', protect, addAddress)
router.put('/:id', protect, updateAddress)
router.delete('/:id', protect, deleteAddress)

export default router