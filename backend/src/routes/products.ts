import express from 'express';
import mockPrisma from '../mockPrisma';

const router = express.Router();
const prisma = mockPrisma;

// Types for request validation
interface CreateProductRequest {
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
}

// Validation helper
const validateProductData = (data: any): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== 'string' || data.name.trim().length === 0) {
    errors.push('Product name is required and must be a non-empty string');
  }

  if (data.price === undefined || data.price === null) {
    errors.push('Price is required');
  } else if (typeof data.price !== 'number' || isNaN(data.price) || data.price <= 0) {
    errors.push('Price must be a positive number');
  }

  if (data.description && typeof data.description !== 'string') {
    errors.push('Description must be a string');
  }

  if (data.imageUrl && typeof data.imageUrl !== 'string') {
    errors.push('Image URL must be a string');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// GET /products - Fetch all products
router.get('/', async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch products'
    });
  }
});

// POST /products - Create a new product
router.post('/', async (req, res) => {
  try {
    const { name, price, description, imageUrl }: CreateProductRequest = req.body;

    // Validate input data
    const validation = validateProductData(req.body);
    if (!validation.isValid) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Invalid product data',
        details: validation.errors
      });
    }

    // Create product in database
    const newProduct = await prisma.product.create({
      name: name.trim(),
      price: Number(price),
      description: description?.trim() || null,
      imageUrl: imageUrl?.trim() || null
    });

    return res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error creating product:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to create product'
    });
  }
});

// GET /products/:id - Fetch single product by ID (bonus endpoint)
router.get('/:id', async (req, res) => {
  try {
    const productId = parseInt(req.params.id);

    if (isNaN(productId)) {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Product ID must be a valid number'
      });
    }

    const product = await prisma.product.findUnique({ id: productId });

    if (!product) {
      return res.status(404).json({
        error: 'Not Found',
        message: 'Product not found'
      });
    }

    return res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to fetch product'
    });
  }
});

// GET /products/search - Search products by query
router.get('/search', async (req, res) => {
  try {
    const query = req.query.q as string;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({
        error: 'Validation Error',
        message: 'Search query is required'
      });
    }

    const searchTerm = query.toLowerCase().trim();

    // Filter products by name or description containing search term
    const allProducts = await prisma.product.findMany();
    const filteredProducts = allProducts.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      (product.description && product.description.toLowerCase().includes(searchTerm))
    );

    return res.json({
      query: query,
      total: filteredProducts.length,
      products: filteredProducts
    });
  } catch (error) {
    console.error('Error searching products:', error);
    return res.status(500).json({
      error: 'Internal Server Error',
      message: 'Failed to search products'
    });
  }
});

export default router;
