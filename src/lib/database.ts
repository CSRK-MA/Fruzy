// Simple local storage database implementation
export interface Order {
  id: string;
  reference_number: string;
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  items: OrderItem[];
  total_amount: number;
  status: 'pending' | 'completed' | 'cancelled';
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
  image?: string;
}

export interface AdminUser {
  email: string;
  password: string;
}

class LocalDatabase {
  private readonly ORDERS_KEY = 'fruzy_orders';
  private readonly ADMIN_KEY = 'fruzy_admin';
  private readonly CURRENT_USER_KEY = 'fruzy_current_user';

  constructor() {
    this.initializeAdmin();
  }

  // Initialize default admin user
  private initializeAdmin() {
    const existingAdmin = localStorage.getItem(this.ADMIN_KEY);
    if (!existingAdmin) {
      const defaultAdmin: AdminUser = {
        email: 'admin@fruzy.com',
        password: 'password123'
      };
      localStorage.setItem(this.ADMIN_KEY, JSON.stringify(defaultAdmin));
    }
  }

  // Generate unique reference number
  generateReferenceNumber(): string {
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    return `FRZ${timestamp}${random}`;
  }

  // Orders CRUD operations
  async createOrder(orderData: Omit<Order, 'id' | 'created_at' | 'updated_at'>): Promise<{ data: Order | null; error: string | null }> {
    try {
      const order: Order = {
        ...orderData,
        id: crypto.randomUUID(),
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const orders = this.getOrders();
      orders.unshift(order);
      localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders));

      return { data: order, error: null };
    } catch (error) {
      return { data: null, error: 'Failed to create order' };
    }
  }

  getOrders(): Order[] {
    try {
      const orders = localStorage.getItem(this.ORDERS_KEY);
      return orders ? JSON.parse(orders) : [];
    } catch {
      return [];
    }
  }

  async updateOrderStatus(id: string, status: Order['status']): Promise<{ error: string | null }> {
    try {
      const orders = this.getOrders();
      const orderIndex = orders.findIndex(order => order.id === id);
      
      if (orderIndex === -1) {
        return { error: 'Order not found' };
      }

      orders[orderIndex].status = status;
      orders[orderIndex].updated_at = new Date().toISOString();
      
      localStorage.setItem(this.ORDERS_KEY, JSON.stringify(orders));
      return { error: null };
    } catch {
      return { error: 'Failed to update order' };
    }
  }

  getOrderByReference(referenceNumber: string): Order | null {
    const orders = this.getOrders();
    return orders.find(order => order.reference_number === referenceNumber) || null;
  }

  // Admin authentication
  async signIn(email: string, password: string): Promise<{ user: AdminUser | null; error: string | null }> {
    try {
      // Simulate network delay for realistic experience
      await new Promise(resolve => setTimeout(resolve, 500));
      
      const adminData = localStorage.getItem(this.ADMIN_KEY);
      if (!adminData) {
        return { user: null, error: 'Admin not found' };
      }

      const admin: AdminUser = JSON.parse(adminData);
      
      if (admin.email === email && admin.password === password) {
        localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(admin));
        return { user: { email: admin.email, password: '' }, error: null }; // Don't return password
      } else {
        return { user: null, error: 'Invalid credentials' };
      }
    } catch {
      return { user: null, error: 'Authentication failed' };
    }
  }

  getCurrentUser(): AdminUser | null {
    try {
      const userData = localStorage.getItem(this.CURRENT_USER_KEY);
      if (userData) {
        const user = JSON.parse(userData);
        // Verify user is still valid
        return user.email ? user : null;
      }
      return null;
    } catch {
      return null;
    }
  }

  signOut(): void {
    localStorage.removeItem(this.CURRENT_USER_KEY);
  }

  // Search and filter orders
  searchOrders(query: string): Order[] {
    const orders = this.getOrders();
    const searchTerm = query.toLowerCase();
    
    return orders.filter(order => 
      order.reference_number.toLowerCase().includes(searchTerm) ||
      order.customer_name.toLowerCase().includes(searchTerm) ||
      order.customer_phone.includes(searchTerm)
    );
  }

  filterOrdersByStatus(status: Order['status'] | 'all'): Order[] {
    const orders = this.getOrders();
    return status === 'all' ? orders : orders.filter(order => order.status === status);
  }

  filterOrdersByDate(date: string): Order[] {
    const orders = this.getOrders();
    return orders.filter(order => 
      new Date(order.created_at).toDateString() === new Date(date).toDateString()
    );
  }

  // Statistics
  getOrderStats() {
    const orders = this.getOrders();
    const today = new Date().toDateString();
    const todayOrders = orders.filter(order => 
      new Date(order.created_at).toDateString() === today
    );

    return {
      totalOrders: orders.length,
      todayOrders: todayOrders.length,
      pendingOrders: orders.filter(order => order.status === 'pending').length,
      completedOrders: orders.filter(order => order.status === 'completed').length,
      totalRevenue: orders
        .filter(order => order.status === 'completed')
        .reduce((sum, order) => sum + order.total_amount, 0),
      todayRevenue: todayOrders
        .filter(order => order.status === 'completed')
        .reduce((sum, order) => sum + order.total_amount, 0)
    };
  }

  // Export data (for backup)
  exportData() {
    return {
      orders: this.getOrders(),
      exportDate: new Date().toISOString()
    };
  }

  // Import data (for restore)
  importData(data: { orders: Order[] }) {
    localStorage.setItem(this.ORDERS_KEY, JSON.stringify(data.orders));
  }
}

export const db = new LocalDatabase();