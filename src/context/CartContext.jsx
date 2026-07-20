import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const { addToast } = useToast();

  // Load cart & coupon from local storage
  useEffect(() => {
    const savedCart = localStorage.getItem('mm_cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
    const savedCoupon = localStorage.getItem('mm_coupon');
    if (savedCoupon) {
      setAppliedCoupon(JSON.parse(savedCoupon));
    }
  }, []);

  // Save cart to local storage
  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('mm_cart', JSON.stringify(newCart));
  };

  const addToCart = (product, quantity = 1) => {
    const existing = cart.find(item => String(item.id) === String(product.id));
    let updatedCart;

    if (existing) {
      const newQty = existing.quantity + quantity;
      if (newQty > product.stock) {
        addToast(`Only ${product.stock} units of ${product.name} are available in stock.`, 'warning');
        return;
      }
      updatedCart = cart.map(item =>
        String(item.id) === String(product.id) ? { ...item, quantity: newQty } : item
      );
      addToast(`Updated ${product.name} quantity to ${newQty}!`, 'success');
    } else {
      if (quantity > product.stock) {
        addToast(`Only ${product.stock} units are in stock.`, 'warning');
        return;
      }
      updatedCart = [...cart, {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        stock: product.stock,
        quantity
      }];
      addToast(`${product.name} added to cart!`, 'success');
    }

    saveCart(updatedCart);
  };

  const removeFromCart = (productId) => {
    const item = cart.find(i => String(i.id) === String(productId));
    const updatedCart = cart.filter(i => String(i.id) !== String(productId));
    saveCart(updatedCart);
    if (item) {
      addToast(`${item.name} removed from cart.`, 'info');
    }
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    const item = cart.find(i => String(i.id) === String(productId));
    if (item && quantity > item.stock) {
      addToast(`Only ${item.stock} units available in stock.`, 'warning');
      return;
    }

    const updatedCart = cart.map(i =>
      String(i.id) === String(productId) ? { ...i, quantity } : i
    );
    saveCart(updatedCart);
  };

  const clearCart = () => {
    saveCart([]);
    removeCoupon();
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  // Coupon Discount Codes Actions
  const applyCoupon = (code) => {
    const cleanedCode = code.trim().toUpperCase();
    let coupon = null;

    if (cleanedCode === 'START10') {
      coupon = { code: 'START10', type: 'percent', value: 10 };
    } else if (cleanedCode === 'GUITAR20') {
      // Check if order contains any guitars
      const hasGuitar = cart.some(item => item.category.toLowerCase().includes('guitar'));
      if (!hasGuitar) {
        addToast('Coupon "GUITAR20" only applies to orders containing guitars.', 'warning');
        return false;
      }
      coupon = { code: 'GUITAR20', type: 'percent', value: 20 };
    } else if (cleanedCode === 'FREESHIP') {
      coupon = { code: 'FREESHIP', type: 'freeship', value: 0 };
    }

    if (coupon) {
      setAppliedCoupon(coupon);
      localStorage.setItem('mm_coupon', JSON.stringify(coupon));
      addToast(`Coupon "${cleanedCode}" applied successfully!`, 'success');
      return true;
    } else {
      addToast('Invalid coupon code. Try "START10", "GUITAR20" or "FREESHIP".', 'danger');
      return false;
    }
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    localStorage.removeItem('mm_coupon');
  };

  const getDiscountAmount = (subtotal) => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === 'percent') {
      return (subtotal * appliedCoupon.value) / 100;
    }
    return 0;
  };

  const getShippingFee = (subtotal) => {
    if (appliedCoupon && appliedCoupon.type === 'freeship') return 0;
    return subtotal > 500 ? 0 : 35;
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      getDiscountAmount,
      getShippingFee
    }}>
      {children}
    </CartContext.Provider>
  );
};
