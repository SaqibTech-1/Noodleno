import express from 'express';
import {
  getPages,
  getContentList,
  getContentItem,
  updateContent,
  createPage,
  createContent
} from '../controllers/content.controller.js';
import { protect, restrictTo } from '../middlewares/auth.middleware.js';

const router = express.Router();

// Public endpoints for frontend
router.get('/pages', getPages);
router.get('/content/:key', getContentItem);

// Admin-only endpoints
router.post('/admin/pages', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), createPage);
router.post('/admin/content', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), createContent);
router.put('/content/:key', protect, restrictTo('ADMIN', 'SUPER_ADMIN'), updateContent);

export default router;