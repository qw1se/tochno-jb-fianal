export interface Order {
  id: string;
  userId: string;
  userEmail: string;
  productId: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
}

const ORDERS_KEY = 'orders';

class OrderService {
  private getOrders(): Order[] {
    const orders = localStorage.getItem(ORDERS_KEY);
    return orders ? JSON.parse(orders) : [];
  }

  private saveOrders(orders: Order[]): void {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }

  async getAllOrders(): Promise<Order[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = this.getOrders();
        // Sort by date - newest first (реальные заказы пользователей будут сверху)
        const sortedOrders = orders.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        resolve(sortedOrders);
      }, 300);
    });
  }

  async getUserOrders(userId: string): Promise<Order[]> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = this.getOrders();
        const userOrders = orders.filter(order => order.userId === userId);
        // Sort by date - newest first
        const sortedOrders = userOrders.sort((a, b) => 
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        resolve(sortedOrders);
      }, 300);
    });
  }

  async getOrderById(id: string): Promise<Order | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = this.getOrders();
        const order = orders.find(o => o.id === id) || null;
        resolve(order);
      }, 300);
    });
  }

  async createOrder(orderData: {
    userId: string;
    userEmail: string;
    productId: string;
    productName: string;
    quantity: number;
    price: number;
  }): Promise<Order> {
    return new Promise((resolve) => {
      setTimeout(() => {
        const orders = this.getOrders();
        const newOrder: Order = {
          id: Date.now().toString(),
          userId: orderData.userId,
          userEmail: orderData.userEmail,
          productId: orderData.productId,
          productName: orderData.productName,
          quantity: orderData.quantity,
          totalPrice: orderData.price * orderData.quantity,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        
        orders.push(newOrder);
        this.saveOrders(orders);
        resolve(newOrder);
      }, 300);
    });
  }

  async updateOrderStatus(id: string, status: Order['status']): Promise<Order> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const orders = this.getOrders();
        const index = orders.findIndex(o => o.id === id);
        
        if (index === -1) {
          reject(new Error('Order not found'));
          return;
        }

        orders[index].status = status;
        this.saveOrders(orders);
        resolve(orders[index]);
      }, 300);
    });
  }

  async deleteOrder(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const orders = this.getOrders();
        const filteredOrders = orders.filter(o => o.id !== id);
        
        if (filteredOrders.length === orders.length) {
          reject(new Error('Order not found'));
          return;
        }

        this.saveOrders(filteredOrders);
        resolve();
      }, 300);
    });
  }

  // Initialize demo orders (150+ orders)
  initializeDemoOrders(): void {
    const existingOrders = this.getOrders();
    if (existingOrders.length > 0) return; // Don't initialize if orders exist

    const products = [
      'Wireless Headphones', 'Smartphone Case', 'USB-C Cable', 'Laptop Stand',
      'Bluetooth Speaker', 'Mechanical Keyboard', 'Wireless Mouse', 'Monitor 27"',
      'External SSD 1TB', 'Gaming Chair', 'Desk Lamp', 'Webcam HD',
      'Microphone USB', 'Phone Charger', 'Power Bank', 'HDMI Cable',
      'Ethernet Cable', 'Router WiFi 6', 'Smart Watch', 'Fitness Tracker',
      'iPad Pro', 'MacBook Air', 'AirPods Pro', 'Magic Keyboard', 'Apple Pencil',
      'Samsung Galaxy S23', 'Google Pixel 8', 'Sony WH-1000XM5', 'Logitech MX Master',
      'Dell XPS 15', 'HP Spectre x360', 'Asus ROG Strix', 'MSI Gaming Laptop',
      'Nintendo Switch', 'PlayStation 5', 'Xbox Series X', 'Steam Deck',
      'GoPro Hero 11', 'DJI Mini 3 Pro', 'Canon EOS R6', 'Sony A7 IV',
      'Bose QuietComfort', 'JBL Flip 6', 'Anker PowerCore', 'RavPower Charger',
      'SanDisk Extreme', 'WD My Passport', 'Samsung T7', 'Crucial MX500',
      'Herman Miller Chair', 'Secretlab Titan', 'FlexiSpot Desk', 'LG UltraGear Monitor'
    ];

    const users = [
      { id: 'demo-user-1', email: 'john.doe@example.com' },
      { id: 'demo-user-2', email: 'jane.smith@example.com' },
      { id: 'demo-user-3', email: 'bob.wilson@example.com' },
      { id: 'demo-user-4', email: 'alice.brown@example.com' },
      { id: 'demo-user-5', email: 'charlie.davis@example.com' },
      { id: 'demo-user-6', email: 'emma.jones@example.com' },
      { id: 'demo-user-7', email: 'david.miller@example.com' },
      { id: 'demo-user-8', email: 'sarah.white@example.com' },
      { id: 'demo-user-9', email: 'michael.taylor@example.com' },
      { id: 'demo-user-10', email: 'olivia.anderson@example.com' },
      { id: 'demo-user-11', email: 'james.thomas@example.com' },
      { id: 'demo-user-12', email: 'sophia.jackson@example.com' },
      { id: 'demo-user-13', email: 'william.harris@example.com' },
      { id: 'demo-user-14', email: 'ava.martin@example.com' },
      { id: 'demo-user-15', email: 'lucas.garcia@example.com' },
      { id: 'demo-user-16', email: 'mia.rodriguez@example.com' },
      { id: 'demo-user-17', email: 'ethan.martinez@example.com' },
      { id: 'demo-user-18', email: 'isabella.hernandez@example.com' },
      { id: 'demo-user-19', email: 'alexander.lopez@example.com' },
      { id: 'demo-user-20', email: 'charlotte.gonzalez@example.com' },
      { id: 'demo-user-21', email: 'daniel.wilson@example.com' },
      { id: 'demo-user-22', email: 'amelia.moore@example.com' },
      { id: 'demo-user-23', email: 'matthew.taylor@example.com' },
      { id: 'demo-user-24', email: 'harper.anderson@example.com' },
      { id: 'demo-user-25', email: 'joseph.thomas@example.com' },
    ];

    const statuses: Order['status'][] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

    const demoOrders: Order[] = [];

    // Generate 150 orders (все старые - от 30 до 90 дней назад)
    for (let i = 0; i < 150; i++) {
      const user = users[Math.floor(Math.random() * users.length)];
      const product = products[Math.floor(Math.random() * products.length)];
      const quantity = Math.floor(Math.random() * 5) + 1; // 1-5
      const price = Math.floor(Math.random() * 1500) + 50; // 50-1550
      const status = statuses[Math.floor(Math.random() * statuses.length)];
      const daysAgo = Math.floor(Math.random() * 61) + 30; // 30-90 days ago (старые заказы)

      demoOrders.push({
        id: (1001 + i).toString(),
        userId: user.id,
        userEmail: user.email,
        productId: (Math.floor(Math.random() * 50) + 1).toString(),
        productName: product,
        quantity,
        totalPrice: price * quantity,
        status,
        createdAt: new Date(Date.now() - daysAgo * 24 * 60 * 60 * 1000).toISOString(),
      });
    }

    this.saveOrders(demoOrders);
  }
  
  // Add real user orders to existing demo orders
  addUserOrder(order: Order): void {
    const orders = this.getOrders();
    orders.push(order);
    this.saveOrders(orders);
  }
}

export default new OrderService();
