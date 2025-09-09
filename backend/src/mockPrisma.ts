// Simple in-memory product store for testing
// This replaces Prisma for initial testing without database setup

interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  createdAt: string;
}

class InMemoryProductStore {
  private products: Product[] = [
    {
      id: 1,
      name: "Sample Product 1",
      price: 29.99,
      description: "This is a sample product for testing",
      imageUrl: "https://via.placeholder.com/300x200",
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      name: "Sample Product 2", 
      price: 49.99,
      description: "Another sample product to showcase the grid layout",
      imageUrl: "https://via.placeholder.com/300x200/0066cc/ffffff",
      createdAt: new Date().toISOString()
    }
  ];
  private nextId = 3;

  async findMany(): Promise<Product[]> {
    // Return products sorted by createdAt desc (newest first)
    return [...this.products].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }

  async create(data: {
    name: string;
    price: number;
    description?: string | null;
    imageUrl?: string | null;
  }): Promise<Product> {
    const newProduct: Product = {
      id: this.nextId++,
      name: data.name,
      price: data.price,
      description: data.description || undefined,
      imageUrl: data.imageUrl || undefined,
      createdAt: new Date().toISOString()
    };
    
    this.products.push(newProduct);
    return newProduct;
  }

  async findUnique(where: { id: number }): Promise<Product | null> {
    return this.products.find(p => p.id === where.id) || null;
  }

  async $disconnect(): Promise<void> {
    // No-op for in-memory store
  }
}

// Create singleton instance
const mockPrisma = {
  product: new InMemoryProductStore(),
  $disconnect: async () => {}
};

export default mockPrisma;
