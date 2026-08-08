import express from 'express'
import {
  getBranches,
  getBranchById,
  createBranch,
  updateBranch,
  deleteBranch
} from '../controllers/branch.controller.js'
import { protect, restrictTo } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/', getBranches)
router.get('/:id', getBranchById)
router.post('/', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), createBranch)
router.put('/:id', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), updateBranch)
router.delete('/:id', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), deleteBranch)

export default router