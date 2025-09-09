// Product type definitions
export interface Product {
  id: number;
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductInput {
  name: string;
  price: number;
  description?: string;
  imageUrl?: string;
}

// API base URL from environment variables
const getApiUrl = (): string => {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  if (!apiUrl) {
    throw new Error('NEXT_PUBLIC_API_URL environment variable is not defined');
  }
  return apiUrl;
};

// Fetch all products
export async function getProducts(): Promise<Product[]> {
  try {
    const apiUrl = getApiUrl();
    const response = await fetch(`${apiUrl}/products`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
    }

    const products: Product[] = await response.json();
    return products;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error fetching products: ${error.message}`);
    }
    throw new Error('Unknown error occurred while fetching products');
  }
}

// Add a new product
export async function addProduct(product: ProductInput): Promise<Product> {
  try {
    const apiUrl = getApiUrl();
    const response = await fetch(`${apiUrl}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    });

    if (!response.ok) {
      const errorMessage = await response.text().catch(() => 'Unknown error');
      throw new Error(`Failed to add product: ${response.status} ${response.statusText} - ${errorMessage}`);
    }

    const createdProduct: Product = await response.json();
    return createdProduct;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Error adding product: ${error.message}`);
    }
    throw new Error('Unknown error occurred while adding product');
  }
}
