import { sendSuccess, sendError } from '../utils/response.js';
import prisma from '../config/prisma.js';

export const getPages = async (req, res) => {
  try {
    const pages = await prisma.page.findMany({
      include: { contents: true },
      orderBy: { order: 'asc' }
    });
    return sendSuccess(res, pages);
  } catch (err) {
    console.error(err);
    return sendError(res, 'Failed to fetch pages');
  }
};

export const getContentList = async (req, res) => {
  try {
    const contents = await prisma.content.findMany({
      orderBy: { page: { order: 'asc' } }
    });
    return sendSuccess(res, contents);
  } catch (err) {
    console.error(err);
    return sendError(res, 'Failed to fetch content list');
  }
};

export const getContentItem = async (req, res) => {
  try {
    const { key } = req.params;
    const content = await prisma.content.findUnique({ where: { key } });
    if (!content) return sendError(res, 'Content not found', 404);
    return sendSuccess(res, content);
  } catch (err) {
    console.error(err);
    return sendError(res, 'Failed to fetch content');
  }
};

export const updateContent = async (req, res) => {
  try {
    const { key } = req.params;
    const { value, title, type } = req.body;

    if (!value) {
      return sendError(res, 'Value is required', 400);
    }

    const content = await prisma.content.upsert({
      where: { key },
      update: { value, title, type },
      create: { key, value, title: title || key, type: type || 'text' }
    });

    return sendSuccess(res, content, 'Content updated successfully');
  } catch (err) {
    console.error(err);
    return sendError(res, 'Failed to update content');
  }
};

export const createPage = async (req, res) => {
  try {
    const { title, slug, description, order } = req.body;

    if (!title || !slug) {
      return sendError(res, 'Title and slug are required', 400);
    }

    const page = await prisma.page.create({
      data: { title, slug, description, order }
    });

    return sendSuccess(res, page, 'Page created successfully', 201);
  } catch (err) {
    console.error(err);
    return sendError(res, 'Failed to create page');
  }
};

export const createContent = async (req, res) => {
  try {
    const { pageId, key, title, value, type } = req.body;

    if (!key || !value) {
      return sendError(res, 'Key and value are required', 400);
    }

    const content = await prisma.content.create({
      data: {
        pageId: pageId ? parseInt(pageId) : undefined,
        key,
        title: title || key,
        value,
        type: type || 'text'
      }
    });

    return sendSuccess(res, content, 'Content created successfully', 201);
  } catch (err) {
    console.error(err);
    return sendError(res, 'Failed to create content');
  }
};