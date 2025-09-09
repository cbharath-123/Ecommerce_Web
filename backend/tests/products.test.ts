import request from 'supertest';
import app from '../src/app';

// TODO: Mock Prisma client for testing to avoid database dependency
// TODO: Set up test database or use in-memory database for integration tests
// TODO: Add setup/teardown hooks for test data management

describe('Products API', () => {
  describe('GET /products', () => {
    it('should return 200 and JSON array of products', async () => {
      const response = await request(app)
        .get('/products')
        .expect('Content-Type', /json/)
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      
      // If products exist, validate structure
      if (response.body.length > 0) {
        const product = response.body[0];
        expect(product).toHaveProperty('id');
        expect(product).toHaveProperty('name');
        expect(product).toHaveProperty('price');
        expect(product).toHaveProperty('createdAt');
        expect(typeof product.id).toBe('number');
        expect(typeof product.name).toBe('string');
        expect(typeof product.price).toBe('number');
      }
    });

    // TODO: Add test for error handling when database is unavailable
    it.skip('should handle database errors gracefully', async () => {
      // Mock Prisma to throw error
      // Test 500 response
    });
  });

  describe('POST /products', () => {
    const validProduct = {
      name: 'Test Product',
      price: 29.99,
      description: 'A test product for API testing',
      imageUrl: 'https://example.com/test-image.jpg'
    };

    it('should create product and return 201 with created object', async () => {
      const response = await request(app)
        .post('/products')
        .send(validProduct)
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', validProduct.name);
      expect(response.body).toHaveProperty('price', validProduct.price);
      expect(response.body).toHaveProperty('description', validProduct.description);
      expect(response.body).toHaveProperty('imageUrl', validProduct.imageUrl);
      expect(response.body).toHaveProperty('createdAt');
      expect(typeof response.body.id).toBe('number');
      expect(typeof response.body.createdAt).toBe('string');
    });

    it('should create product with minimal data (name and price only)', async () => {
      const minimalProduct = {
        name: 'Minimal Test Product',
        price: 9.99
      };

      const response = await request(app)
        .post('/products')
        .send(minimalProduct)
        .expect('Content-Type', /json/)
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body).toHaveProperty('name', minimalProduct.name);
      expect(response.body).toHaveProperty('price', minimalProduct.price);
      expect(response.body.description).toBeNull();
      expect(response.body.imageUrl).toBeNull();
    });

    it('should return 400 for missing name', async () => {
      const invalidProduct = {
        price: 29.99,
        description: 'Missing name'
      };

      const response = await request(app)
        .post('/products')
        .send(invalidProduct)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
      expect(response.body).toHaveProperty('details');
      expect(Array.isArray(response.body.details)).toBe(true);
      expect(response.body.details).toContain('Product name is required and must be a non-empty string');
    });

    it('should return 400 for missing price', async () => {
      const invalidProduct = {
        name: 'Product without price',
        description: 'Missing price'
      };

      const response = await request(app)
        .post('/products')
        .send(invalidProduct)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
      expect(response.body.details).toContain('Price is required');
    });

    it('should return 400 for invalid price (negative)', async () => {
      const invalidProduct = {
        name: 'Product with negative price',
        price: -10
      };

      const response = await request(app)
        .post('/products')
        .send(invalidProduct)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
      expect(response.body.details).toContain('Price must be a positive number');
    });

    it('should return 400 for invalid price (zero)', async () => {
      const invalidProduct = {
        name: 'Product with zero price',
        price: 0
      };

      const response = await request(app)
        .post('/products')
        .send(invalidProduct)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.details).toContain('Price must be a positive number');
    });

    it('should return 400 for empty name', async () => {
      const invalidProduct = {
        name: '   ', // whitespace only
        price: 29.99
      };

      const response = await request(app)
        .post('/products')
        .send(invalidProduct)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body.details).toContain('Product name is required and must be a non-empty string');
    });

    // TODO: Add test for database constraint violations
    it.skip('should handle database errors gracefully', async () => {
      // Mock Prisma to throw error
      // Test 500 response
    });
  });

  describe('GET /products/:id', () => {
    // TODO: Create test product first, then fetch it
    it.skip('should return specific product by ID', async () => {
      // Create a product first
      // Then fetch it by ID
      // Verify response structure
    });

    it('should return 404 for non-existent product', async () => {
      const nonExistentId = 999999;
      
      const response = await request(app)
        .get(`/products/${nonExistentId}`)
        .expect('Content-Type', /json/)
        .expect(404);

      expect(response.body).toHaveProperty('error', 'Not Found');
      expect(response.body).toHaveProperty('message', 'Product not found');
    });

    it('should return 400 for invalid product ID', async () => {
      const invalidId = 'not-a-number';
      
      const response = await request(app)
        .get(`/products/${invalidId}`)
        .expect('Content-Type', /json/)
        .expect(400);

      expect(response.body).toHaveProperty('error', 'Validation Error');
      expect(response.body).toHaveProperty('message', 'Product ID must be a valid number');
    });
  });
});

// TODO: Add integration tests with actual database
// TODO: Add performance tests for large datasets
// TODO: Add tests for CORS functionality
// TODO: Add tests for error handling middleware
