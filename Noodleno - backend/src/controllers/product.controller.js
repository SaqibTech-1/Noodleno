import { sendSuccess, sendError } from '../utils/response.js'
import prisma from '../config/prisma.js'

// ─── Get All Products ─────────────────────────────────

export const getProducts = async (req, res) => {
  try {
    const { category, featured, search, page = 1, limit = 12 } = req.query

    const where = { isAvailable: true }

    if (category) {
      where.category = { slug: category }
    }

    if (featured === 'true') {
      where.featured = true
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } }
      ]
    }

    const skip = (parseInt(page) - 1) * parseInt(limit)

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: parseInt(limit),
        orderBy: { createdAt: 'desc' },
        include: {
          category: { select: { id: true, name: true, slug: true } },
          images: true,
        }
      }),
      prisma.product.count({ where })
    ])

    const parsed = products.map((p) => ({
      ...p,
      dietary: p.dietary ? JSON.parse(p.dietary) : undefined,
      ingredients: p.ingredients ? JSON.parse(p.ingredients) : undefined,
      price: Number(p.price),
    }))

    return sendSuccess(res, {
      products: parsed,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / parseInt(limit))
      }
    })
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to fetch products')
  }
}

// ─── Get Single Product ───────────────────────────────

export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params

    const product = await prisma.product.findUnique({
      where: { slug },
      include: {
        category: true,
        images: true,
      }
    })

    if (!product) {
      return sendError(res, 'Product not found', 404)
    }

    const parsed = {
      ...product,
      dietary: product.dietary ? JSON.parse(product.dietary) : undefined,
      ingredients: product.ingredients ? JSON.parse(product.ingredients) : undefined,
      price: Number(product.price),
    }

    return sendSuccess(res, parsed)
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to fetch product')
  }
}

// ─── Create Product ───────────────────────────────────

export const createProduct = async (req, res) => {
  try {
    const {
      categoryId, name, slug, description,
      price, image, featured, images
    } = req.body

    if (!categoryId || !name || !slug || !price) {
      return sendError(res, 'categoryId, name, slug and price are required', 400)
    }

    const existing = await prisma.product.findUnique({ where: { slug } })
    if (existing) {
      return sendError(res, 'Slug already exists', 409)
    }

    const product = await prisma.product.create({
      data: {
        categoryId: parseInt(categoryId),
        name,
        slug,
        description,
        price,
        image,
        featured: featured || false,
        images: images
          ? { create: images.map(url => ({ url })) }
          : undefined
      },
      include: { images: true }
    })

    return sendSuccess(res, product, 'Product created', 201)
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to create product')
  }
}

// ─── Update Product ───────────────────────────────────

export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params
    const {
      categoryId, name, slug, description,
      price, image, featured, isAvailable
    } = req.body

    const product = await prisma.product.update({
      where: { id: parseInt(id) },
      data: {
        categoryId: categoryId ? parseInt(categoryId) : undefined,
        name,
        slug,
        description,
        price,
        image,
        featured,
        isAvailable
      }
    })

    return sendSuccess(res, product, 'Product updated')
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to update product')
  }
}

// ─── Delete Product ───────────────────────────────────

export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params

    await prisma.product.delete({
      where: { id: parseInt(id) }
    })

    return sendSuccess(res, null, 'Product deleted')
  } catch (err) {
    console.error(err)
    return sendError(res, 'Failed to delete product')
  }
}