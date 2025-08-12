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

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'icecream' | 'juice' | 'smoothie';
  ingredients?: string;
  available: boolean;
}

export interface AdminUser {
  email: string;
  password: string;
}