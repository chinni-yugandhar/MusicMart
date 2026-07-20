import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { useToast } from './ToastContext';

const ProductContext = createContext(null);

export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToast();

  const fetchProductsAndCategories = async () => {
    setLoading(true);
    try {
      const fetchedProducts = await apiService.getProducts();
      const fetchedCategories = await apiService.getCategories();
      setProducts(fetchedProducts);
      setCategories(fetchedCategories);
    } catch (error) {
      addToast('Failed to load catalog data', 'danger');
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const fetchedOrders = await apiService.getOrders();
      setOrders(fetchedOrders);
    } catch (error) {
      addToast('Failed to load orders', 'danger');
    }
  };

  useEffect(() => {
    fetchProductsAndCategories();
    fetchOrders();
  }, []);

  // Products CRUD
  const addProduct = async (productData) => {
    try {
      const created = await apiService.createProduct(productData);
      setProducts(prev => [...prev, created]);
      addToast('Product added successfully', 'success');
      return created;
    } catch (error) {
      addToast('Failed to add product', 'danger');
      throw error;
    }
  };

  const editProduct = async (id, productData) => {
    try {
      const updated = await apiService.updateProduct(id, productData);
      setProducts(prev => prev.map(p => String(p.id) === String(id) ? updated : p));
      addToast('Product updated successfully', 'success');
      return updated;
    } catch (error) {
      addToast('Failed to update product', 'danger');
      throw error;
    }
  };

  const deleteProduct = async (id) => {
    try {
      await apiService.deleteProduct(id);
      setProducts(prev => prev.filter(p => String(p.id) !== String(id)));
      addToast('Product deleted successfully', 'success');
    } catch (error) {
      addToast('Failed to delete product', 'danger');
      throw error;
    }
  };

  const addReview = async (productId, reviewData) => {
    try {
      const updatedProduct = await apiService.addProductReview(productId, reviewData);
      if (updatedProduct) {
        setProducts(prev => prev.map(p => String(p.id) === String(productId) ? updatedProduct : p));
        addToast('Review submitted successfully!', 'success');
      }
    } catch (error) {
      addToast('Failed to submit review', 'danger');
      throw error;
    }
  };

  // Categories CRUD
  const addCategory = async (categoryData) => {
    try {
      const created = await apiService.createCategory(categoryData);
      setCategories(prev => [...prev, created]);
      addToast('Category added successfully', 'success');
      return created;
    } catch (error) {
      addToast('Failed to add category', 'danger');
      throw error;
    }
  };

  const editCategory = async (id, categoryData) => {
    try {
      const updated = await apiService.updateCategory(id, categoryData);
      setCategories(prev => prev.map(c => String(c.id) === String(id) ? updated : c));
      addToast('Category updated successfully', 'success');
      return updated;
    } catch (error) {
      addToast('Failed to update category', 'danger');
      throw error;
    }
  };

  const deleteCategory = async (id) => {
    try {
      await apiService.deleteCategory(id);
      setCategories(prev => prev.filter(c => String(c.id) !== String(id)));
      addToast('Category deleted successfully', 'success');
    } catch (error) {
      addToast('Failed to delete category', 'danger');
      throw error;
    }
  };

  // Orders Admin
  const placeOrder = async (orderData) => {
    try {
      const created = await apiService.createOrder(orderData);
      setOrders(prev => [created, ...prev]);
      return created;
    } catch (error) {
      addToast('Failed to place order', 'danger');
      throw error;
    }
  };

  const updateOrderStatus = async (id, status) => {
    try {
      const updated = await apiService.updateOrderStatus(id, status);
      setOrders(prev => prev.map(o => o.id === id ? updated : o));
      addToast(`Order marked as ${status}`, 'success');
    } catch (error) {
      addToast('Failed to update order status', 'danger');
      throw error;
    }
  };

  return (
    <ProductContext.Provider value={{
      products,
      categories,
      orders,
      loading,
      refreshData: fetchProductsAndCategories,
      addProduct,
      editProduct,
      deleteProduct,
      addReview,
      addCategory,
      editCategory,
      deleteCategory,
      placeOrder,
      updateOrderStatus,
      fetchOrders
    }}>
      {children}
    </ProductContext.Provider>
  );
};
