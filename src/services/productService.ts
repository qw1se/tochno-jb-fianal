export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  image: string;
  stock: number;
  rating?: number;
  createdBy?: string; // userId who created the product
}

const STORAGE_KEY = 'admin-dashboard-products';

// Начальные mock данные
const initialMockProducts: Product[] = Array.from({ length: 50 }, (_, i) => ({
  id: String(i + 1),
  name: [
    'Wireless Headphones',
    'Smart Watch',
    'Laptop Pro',
    'Gaming Mouse',
    'Mechanical Keyboard',
    'USB-C Hub',
    'Portable SSD',
    'Webcam HD',
    '4K Monitor',
    'Desk Lamp',
  ][i % 10],
  description: 'High-quality product with excellent features and great value for money. Perfect for everyday use.',
  price: Math.floor(Math.random() * 900) + 100,
  category: ['Electronics', 'Accessories', 'Gaming', 'Office', 'Audio'][Math.floor(i / 10)],
  stock: Math.floor(Math.random() * 100),
  rating: Math.random() * 2 + 3,
  image: `https://picsum.photos/seed/${i + 1}/400/300`,
}));

class ProductService {
  private getProducts(): Product[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (error) {
      console.error('Error reading products from localStorage:', error);
    }
    // Если данных нет, сохраняем начальные и возвращаем их
    this.saveProducts(initialMockProducts);
    return initialMockProducts;
  }

  private saveProducts(products: Product[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    } catch (error) {
      console.error('Error saving products to localStorage:', error);
    }
  }

  async getAll(): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return this.getProducts();
  }

  async getById(id: string): Promise<Product> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const products = this.getProducts();
    const product = products.find((p) => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }
    return product;
  }

  async create(data: Omit<Product, 'id'>, userId?: string): Promise<Product> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const products = this.getProducts();
    const newProduct: Product = {
      ...data,
      id: String(Date.now()), // Используем timestamp для уникального ID
      image: data.image || `https://picsum.photos/seed/${Date.now()}/400/300`,
      createdBy: userId,
    };
    products.push(newProduct);
    this.saveProducts(products);
    return newProduct;
  }

  async update(id: string, data: Partial<Product>): Promise<Product> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index === -1) {
      throw new Error('Product not found');
    }
    products[index] = { ...products[index], ...data };
    this.saveProducts(products);
    return products[index];
  }

  async delete(id: string): Promise<void> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    const products = this.getProducts();
    const index = products.findIndex((p) => p.id === id);
    if (index !== -1) {
      products.splice(index, 1);
      this.saveProducts(products);
    }
  }
}

export default new ProductService();
