const express = require('express');
const {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  uploadCategoryImage,
  getCategoryTree,
} = require('../controllers/categoryController');
const { protect, authorize } = require('../middleware/auth');
const { categoryValidation, validate } = require('../middleware/validator');
const upload = require('../middleware/upload');

const router = express.Router();

/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 categories:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Category'
 */
router.get('/', getCategories);

/**
 * @swagger
 * /categories/tree:
 *   get:
 *     summary: Get category tree (hierarchical structure)
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Category tree retrieved
 */
router.get('/tree', getCategoryTree);

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Get single category
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Category retrieved successfully
 *       404:
 *         description: Category not found
 */
router.get('/:id', getCategory);
router.post(
  '/',
  protect,
  authorize('admin'),
  categoryValidation,
  validate,
  createCategory
);
router.put(
  '/:id',
  protect,
  authorize('admin'),
  categoryValidation,
  validate,
  updateCategory
);
router.delete('/:id', protect, authorize('admin'), deleteCategory);
router.post(
  '/:id/image',
  protect,
  authorize('admin'),
  upload.single('image'),
  uploadCategoryImage
);

module.exports = router;
