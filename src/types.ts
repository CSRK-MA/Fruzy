export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'icecream' | 'juice' | 'smoothie';
  ingredients?: string;
}

export interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}