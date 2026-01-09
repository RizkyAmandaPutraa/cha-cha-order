export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'dimsum' | 'minuman' | 'paket';
  stock: number;
  isAvailable: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  customer: CustomerInfo;
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  createdAt: Date;
  paymentMethod: string;
}

export interface CustomerInfo {
  name: string;
  phone: string;
  address: string;
  notes?: string;
}
