import React, { createContext, useContext, useState, useCallback } from 'react';
import { Order, CartItem, CustomerInfo } from '@/types';

interface OrderContextType {
  orders: Order[];
  addOrder: (items: CartItem[], customer: CustomerInfo, paymentMethod: string) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  getOrderById: (orderId: string) => Order | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: 'ORD-001',
      items: [],
      customer: { name: 'Budi Santoso', phone: '081234567890', address: 'Jl. Sudirman No. 123' },
      total: 125000,
      status: 'pending',
      createdAt: new Date(Date.now() - 1000 * 60 * 30),
      paymentMethod: 'Transfer Bank',
    },
    {
      id: 'ORD-002',
      items: [],
      customer: { name: 'Siti Rahayu', phone: '082345678901', address: 'Jl. Gatot Subroto No. 45' },
      total: 85000,
      status: 'processing',
      createdAt: new Date(Date.now() - 1000 * 60 * 60),
      paymentMethod: 'COD',
    },
    {
      id: 'ORD-003',
      items: [],
      customer: { name: 'Ahmad Wijaya', phone: '083456789012', address: 'Jl. Diponegoro No. 78' },
      total: 210000,
      status: 'completed',
      createdAt: new Date(Date.now() - 1000 * 60 * 120),
      paymentMethod: 'Transfer Bank',
    },
  ]);

  const addOrder = useCallback((items: CartItem[], customer: CustomerInfo, paymentMethod: string) => {
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const newOrder: Order = {
      id: `ORD-${String(orders.length + 1).padStart(3, '0')}`,
      items,
      customer,
      total,
      status: 'pending',
      createdAt: new Date(),
      paymentMethod,
    };
    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }, [orders.length]);

  const updateOrderStatus = useCallback((orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status } : order
      )
    );
  }, []);

  const getOrderById = useCallback((orderId: string) => {
    return orders.find((order) => order.id === orderId);
  }, [orders]);

  return (
    <OrderContext.Provider value={{ orders, addOrder, updateOrderStatus, getOrderById }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrders() {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrderProvider');
  }
  return context;
}
