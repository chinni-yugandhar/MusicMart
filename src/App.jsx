import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Context Providers
import { ToastProvider } from './context/ToastContext';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';

// Components & Route Gaurds
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute';

// Layouts
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

// Common Pages
import Login from './pages/common/Login';
import Register from './pages/common/Register';
import ForgotPassword from './pages/common/ForgotPassword';
import About from './pages/common/About';
import Contact from './pages/common/Contact';
import FAQ from './pages/common/FAQ';
import NotFound from './pages/common/NotFound';
import AuthOptions from './pages/common/AuthOptions';

// Customer Pages
import Home from './pages/user/Home';
import Shop from './pages/user/Shop';
import Categories from './pages/user/Categories';
import ProductDetails from './pages/user/ProductDetails';
import SearchProducts from './pages/user/SearchProducts';
import Wishlist from './pages/user/Wishlist';
import Cart from './pages/user/Cart';
import Checkout from './pages/user/Checkout';
import OrderSuccess from './pages/user/OrderSuccess';
import MyOrders from './pages/user/MyOrders';
import Profile from './pages/user/Profile';

// Admin Pages
import Dashboard from './pages/admin/Dashboard';
import Products from './pages/admin/Products';
import AddProduct from './pages/admin/AddProduct';
import EditProduct from './pages/admin/EditProduct';
import CategoriesAdmin from './pages/admin/CategoriesAdmin';
import OrdersAdmin from './pages/admin/OrdersAdmin';
import CustomersAdmin from './pages/admin/CustomersAdmin';
import ReviewsAdmin from './pages/admin/ReviewsAdmin';
import ReportsAdmin from './pages/admin/ReportsAdmin';
import SettingsAdmin from './pages/admin/SettingsAdmin';
import ProfileAdmin from './pages/admin/ProfileAdmin';

const App = () => {
  return (
    <ToastProvider>
      <AuthProvider>
        <ProductProvider>
          <CartProvider>
            <WishlistProvider>
              <Router>
                <Routes>
                  {/* Customer Module Routes */}
                  <Route path="/" element={<UserLayout />}>
                    <Route index element={<Home />} />
                    <Route path="shop" element={<Shop />} />
                    <Route path="categories" element={<Categories />} />
                    <Route path="product/:id" element={<ProductDetails />} />
                    <Route path="search" element={<SearchProducts />} />
                    <Route path="wishlist" element={<Wishlist />} />
                    <Route path="cart" element={<Cart />} />
                    
                    {/* Protected User Pages */}
                    <Route path="checkout" element={
                      <ProtectedRoute>
                        <Checkout />
                      </ProtectedRoute>
                    } />
                    <Route path="order-success" element={
                      <ProtectedRoute>
                        <OrderSuccess />
                      </ProtectedRoute>
                    } />
                    <Route path="orders" element={
                      <ProtectedRoute>
                        <MyOrders />
                      </ProtectedRoute>
                    } />
                    <Route path="profile" element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    } />

                    {/* Common / Authentication Routes */}
                    <Route path="login" element={<Login />} />
                    <Route path="login-options" element={<AuthOptions />} />
                    <Route path="register" element={<Register />} />
                    <Route path="forgot-password" element={<ForgotPassword />} />
                    <Route path="about" element={<About />} />
                    <Route path="contact" element={<Contact />} />
                    <Route path="faq" element={<FAQ />} />
                    <Route path="*" element={<NotFound />} />
                  </Route>

                  {/* Admin Dashboard Routes */}
                  <Route path="/admin" element={
                    <ProtectedRoute adminOnly>
                      <AdminLayout />
                    </ProtectedRoute>
                  }>
                    <Route index element={<Dashboard />} />
                    <Route path="products" element={<Products />} />
                    <Route path="products/add" element={<AddProduct />} />
                    <Route path="products/edit/:id" element={<EditProduct />} />
                    <Route path="categories" element={<CategoriesAdmin />} />
                    <Route path="orders" element={<OrdersAdmin />} />
                    <Route path="customers" element={<CustomersAdmin />} />
                    <Route path="reviews" element={<ReviewsAdmin />} />
                    <Route path="reports" element={<ReportsAdmin />} />
                    <Route path="settings" element={<SettingsAdmin />} />
                    <Route path="profile" element={<ProfileAdmin />} />
                  </Route>
                </Routes>
              </Router>
            </WishlistProvider>
          </CartProvider>
        </ProductProvider>
      </AuthProvider>
    </ToastProvider>
  );
};

export default App;
