import { useState, useEffect } from 'react';
import { db, Order } from '../lib/database';

export const useOrders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = () => {
    try {
      setLoading(true);
      const allOrders = db.getOrders();
      setOrders(allOrders);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    try {
      const { error } = await db.updateOrderStatus(id, status);
      
      if (error) {
        setError(error);
        return;
      }
      
      // Update local state
      setOrders(prev => prev.map(order => 
        order.id === id ? { ...order, status, updated_at: new Date().toISOString() } : order
      ));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update order');
    }
  };

  const createOrder = async (orderData: Omit<Order, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const { data, error } = await db.createOrder(orderData);
      
      if (data) {
        setOrders(prev => [data, ...prev]);
      }
      
      return { data, error };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : 'Failed to create order' };
    }
  };

  const searchOrders = (query: string) => {
    const results = db.searchOrders(query);
    setOrders(results);
  };

  const filterOrdersByStatus = (status: Order['status'] | 'all') => {
    const results = db.filterOrdersByStatus(status);
    setOrders(results);
  };

  const filterOrdersByDate = (date: string) => {
    const results = db.filterOrdersByDate(date);
    setOrders(results);
  };

  const getOrderStats = () => {
    return db.getOrderStats();
  };

  useEffect(() => {
    fetchOrders();
    
    // Set up polling for real-time updates (simulate real-time)
    const interval = setInterval(() => {
      const currentOrders = db.getOrders();
      setOrders(currentOrders);
    }, 5000); // Check for updates every 5 seconds
    
    return () => clearInterval(interval);
  }, []);

  return {
    orders,
    loading,
    error,
    updateOrderStatus,
    createOrder,
    searchOrders,
    filterOrdersByStatus,
    filterOrdersByDate,
    getOrderStats,
    refetch: fetchOrders
  };
};