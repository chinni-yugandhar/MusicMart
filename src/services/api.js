import axios from 'axios';
import { initialProducts, initialCategories, initialOrders, initialUsers } from '../data/mockData';

const BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 3000, // 3 seconds timeout
  headers: {
    'Content-Type': 'application/json',
  }
});

// Helper to initialize local storage if mock API fails
const initLocalStorage = () => {
  if (!localStorage.getItem('mm_products')) {
    localStorage.setItem('mm_products', JSON.stringify(initialProducts));
  }
  if (!localStorage.getItem('mm_categories')) {
    localStorage.setItem('mm_categories', JSON.stringify(initialCategories));
  }
  if (!localStorage.getItem('mm_orders')) {
    localStorage.setItem('mm_orders', JSON.stringify(initialOrders));
  }
  if (!localStorage.getItem('mm_users')) {
    localStorage.setItem('mm_users', JSON.stringify(initialUsers));
  }
};

// Check if Server is online
let isServerOnline = false;

export const checkServerStatus = async () => {
  try {
    await axios.get(`${BASE_URL}/categories`, { timeout: 1000 });
    isServerOnline = true;
  } catch (error) {
    isServerOnline = false;
    initLocalStorage();
  }
  return isServerOnline;
};

// Generic fallback data handler
const getLocalData = (key) => {
  initLocalStorage();
  return JSON.parse(localStorage.getItem(key));
};

const setLocalData = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const apiService = {
  // Categories
  getCategories: async () => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.get('/categories');
      return response.data;
    } else {
      return getLocalData('mm_categories');
    }
  },
  createCategory: async (category) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.post('/categories', category);
      return response.data;
    } else {
      const categories = getLocalData('mm_categories');
      const newCategory = { ...category, id: String(Date.now()) };
      categories.push(newCategory);
      setLocalData('mm_categories', categories);
      return newCategory;
    }
  },
  updateCategory: async (id, category) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.put(`/categories/${id}`, category);
      return response.data;
    } else {
      let categories = getLocalData('mm_categories');
      categories = categories.map(c => c.id === id ? { ...c, ...category } : c);
      setLocalData('mm_categories', categories);
      return { id, ...category };
    }
  },
  deleteCategory: async (id) => {
    const online = await checkServerStatus();
    if (online) {
      await api.delete(`/categories/${id}`);
      return id;
    } else {
      let categories = getLocalData('mm_categories');
      categories = categories.filter(c => c.id !== id);
      setLocalData('mm_categories', categories);
      return id;
    }
  },

  // Products
  getProducts: async () => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.get('/products');
      return response.data;
    } else {
      return getLocalData('mm_products');
    }
  },
  getProductById: async (id) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } else {
      const products = getLocalData('mm_products');
      return products.find(p => String(p.id) === String(id));
    }
  },
  createProduct: async (product) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.post('/products', product);
      return response.data;
    } else {
      const products = getLocalData('mm_products');
      const newProduct = { 
        ...product, 
        id: String(Date.now()), 
        rating: 5.0, 
        reviews: [] 
      };
      products.push(newProduct);
      setLocalData('mm_products', products);
      return newProduct;
    }
  },
  updateProduct: async (id, product) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.put(`/products/${id}`, product);
      return response.data;
    } else {
      let products = getLocalData('mm_products');
      products = products.map(p => String(p.id) === String(id) ? { ...p, ...product } : p);
      setLocalData('mm_products', products);
      return { id, ...product };
    }
  },
  deleteProduct: async (id) => {
    const online = await checkServerStatus();
    if (online) {
      await api.delete(`/products/${id}`);
      return id;
    } else {
      let products = getLocalData('mm_products');
      products = products.filter(p => String(p.id) !== String(id));
      setLocalData('mm_products', products);
      return id;
    }
  },
  addProductReview: async (productId, review) => {
    const online = await checkServerStatus();
    if (online) {
      const product = await apiService.getProductById(productId);
      const updatedReviews = [...(product.reviews || []), review];
      const sum = updatedReviews.reduce((acc, curr) => acc + curr.rating, 0);
      const avgRating = parseFloat((sum / updatedReviews.length).toFixed(1));
      const response = await api.patch(`/products/${productId}`, {
        reviews: updatedReviews,
        rating: avgRating
      });
      return response.data;
    } else {
      let products = getLocalData('mm_products');
      let updatedProduct = null;
      products = products.map(p => {
        if (String(p.id) === String(productId)) {
          const updatedReviews = [...(p.reviews || []), { ...review, id: Date.now() }];
          const sum = updatedReviews.reduce((acc, curr) => acc + curr.rating, 0);
          const avgRating = parseFloat((sum / updatedReviews.length).toFixed(1));
          updatedProduct = { ...p, reviews: updatedReviews, rating: avgRating };
          return updatedProduct;
        }
        return p;
      });
      setLocalData('mm_products', products);
      return updatedProduct;
    }
  },

  // Orders
  getOrders: async () => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.get('/orders');
      return response.data;
    } else {
      return getLocalData('mm_orders');
    }
  },
  createOrder: async (order) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.post('/orders', order);
      return response.data;
    } else {
      const orders = getLocalData('mm_orders');
      const newOrder = { ...order, id: `ORD-${Math.floor(10000 + Math.random() * 90000)}` };
      orders.push(newOrder);
      setLocalData('mm_orders', orders);
      return newOrder;
    }
  },
  updateOrderStatus: async (id, status) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.patch(`/orders/${id}`, { status });
      return response.data;
    } else {
      let orders = getLocalData('mm_orders');
      let updatedOrder = null;
      orders = orders.map(o => {
        if (o.id === id) {
          updatedOrder = { ...o, status };
          return updatedOrder;
        }
        return o;
      });
      setLocalData('mm_orders', orders);
      return updatedOrder;
    }
  },

  // Users
  getUsers: async () => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.get('/users');
      return response.data;
    } else {
      return getLocalData('mm_users');
    }
  },
  createUser: async (user) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.post('/users', user);
      return response.data;
    } else {
      const users = getLocalData('mm_users');
      const newUser = { ...user, id: String(Date.now()) };
      users.push(newUser);
      setLocalData('mm_users', users);
      return newUser;
    }
  },
  updateUser: async (id, userData) => {
    const online = await checkServerStatus();
    if (online) {
      const response = await api.patch(`/users/${id}`, userData);
      return response.data;
    } else {
      let users = getLocalData('mm_users');
      let updatedUser = null;
      users = users.map(u => {
        if (String(u.id) === String(id)) {
          updatedUser = { ...u, ...userData };
          return updatedUser;
        }
        return u;
      });
      setLocalData('mm_users', users);
      return updatedUser;
    }
  }
};
