const express = require('express');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProductSpecifications,
  searchProducts,
} = require('../controllers/productController');

const router = express.Router();

router.get('/search', searchProducts);
router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.post('/', createProduct);
router.patch('/:id/specifications', updateProductSpecifications);

module.exports = router;
