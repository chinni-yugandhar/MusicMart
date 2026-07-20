import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const WishlistContext = createContext(null);

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider');
  }
  return context;
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const { addToast } = useToast();

  useEffect(() => {
    const savedWishlist = localStorage.getItem('mm_wishlist');
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist));
    }
  }, []);

  const saveWishlist = (newWishlist) => {
    setWishlist(newWishlist);
    localStorage.setItem('mm_wishlist', JSON.stringify(newWishlist));
  };

  const toggleWishlist = (product) => {
    const exists = wishlist.some(item => String(item.id) === String(product.id));
    let updated;

    if (exists) {
      updated = wishlist.filter(item => String(item.id) !== String(product.id));
      addToast(`${product.name} removed from wishlist.`, 'info');
    } else {
      updated = [...wishlist, product];
      addToast(`${product.name} added to wishlist!`, 'success');
    }

    saveWishlist(updated);
  };

  const removeFromWishlist = (productId) => {
    const updated = wishlist.filter(item => String(item.id) !== String(productId));
    saveWishlist(updated);
    addToast('Removed from wishlist.', 'info');
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => String(item.id) === String(productId));
  };

  return (
    <WishlistContext.Provider value={{
      wishlist,
      toggleWishlist,
      removeFromWishlist,
      isInWishlist
    }}>
      {children}
    </WishlistContext.Provider>
  );
};
