const productRepository = require('../repositories/productRepository');

function parseId(rawId) {
  const id = parseInt(rawId, 10);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

async function getAllProducts(req, res, next) {
  try {
    const products = await productRepository.findAll();
    res.json(products);
  } catch (error) {
    next(error);
  }
}

async function getProductById(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    const product = await productRepository.findById(id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
}

async function createProduct(req, res, next) {
  try {
    const { category, title, price, warehouses, specifications } = req.body;

    if (!category || !title || price == null) {
      return res.status(400).json({ message: 'category, title, and price are required' });
    }

    const product = await productRepository.create({
      category,
      title,
      price,
      warehouses,
      specifications,
    });

    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
}

async function updateProductSpecifications(req, res, next) {
  try {
    const id = parseId(req.params.id);
    if (!id) {
      return res.status(400).json({ message: 'Invalid product id' });
    }

    if (!req.body.specifications || typeof req.body.specifications !== 'object') {
      return res.status(400).json({ message: 'specifications object is required' });
    }

    const product = await productRepository.updateSpecifications(id, req.body.specifications);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
}

async function searchProducts(req, res, next) {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 100);

    const { data, total } = await productRepository.search({
      title: req.query.title,
      page,
      limit,
    });

    res.json({
      data,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProductSpecifications,
  searchProducts,
};
