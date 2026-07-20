import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import EmptyState from '../../components/EmptyState/EmptyState';
import Button from '../../components/Button/Button';
import { FiTrash2, FiShoppingCart, FiMinus, FiPlus, FiArrowRight, FiPercent, FiX } from 'react-icons/fi';

const Cart = () => {
  const { 
    cart, removeFromCart, updateQuantity, getCartTotal, clearCart, 
    appliedCoupon, applyCoupon, removeCoupon, getDiscountAmount, getShippingFee 
  } = useCart();

  const [couponInput, setCouponInput] = useState('');

  const subtotal = getCartTotal();
  const discount = getDiscountAmount(subtotal);
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.08; // 8% mock tax
  const shipping = getShippingFee(subtotal);
  const grandTotal = taxableAmount + tax + shipping;

  const handleApplyCouponSubmit = (e) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const success = applyCoupon(couponInput.trim());
      if (success) {
        setCouponInput('');
      }
    }
  };

  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'Shopping Cart', link: '/cart' }]} />

      <div className="container py-3">
        <div className="d-flex align-items-center justify-content-between mb-4 border-bottom border-secondary border-opacity-25 pb-2">
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Shopping Cart
          </h2>
          {cart.length > 0 && (
            <button 
              type="button" 
              onClick={clearCart} 
              className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1 rounded-pill px-3"
            >
              <FiTrash2 size={14} /> Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="card-premium border-0 py-5">
            <EmptyState
              icon={FiShoppingCart}
              title="Your Cart is Empty"
              description="Looks like you haven't added any instruments to your shopping cart yet."
              actionText="Browse Gear Now"
              actionLink="/shop"
            />
          </div>
        ) : (
          <div className="row g-4">
            {/* Cart Items list */}
            <div className="col-lg-8">
              <div className="d-flex flex-column gap-3">
                {cart.map((item) => (
                  <div key={item.id} className="card border-0 card-premium p-3 fade-in">
                    <div className="row align-items-center g-3">
                      {/* Product Thumbnail */}
                      <div className="col-4 col-sm-3 col-md-2">
                        <div className="bg-dark bg-opacity-20 rounded p-2 text-center" style={{ height: '80px' }}>
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="img-fluid h-100 object-fit-contain"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }}
                          />
                        </div>
                      </div>

                      {/* Product Title and Info */}
                      <div className="col-8 col-sm-4 col-md-5">
                        <span className="text-uppercase text-warning fw-semibold fs-8">{item.category}</span>
                        <h6 className="fw-bold mb-1 text-truncate text-white">
                          <Link to={`/product/${item.id}`} className="text-white hover-primary">{item.name}</Link>
                        </h6>
                        <span className="text-muted fs-7">Unit Price: <strong>${item.price.toFixed(2)}</strong></span>
                      </div>

                      {/* Quantity Selector */}
                      <div className="col-6 col-sm-3 col-md-3 d-flex align-items-center justify-content-start justify-content-sm-center">
                        <div className="d-flex align-items-center border border-secondary border-opacity-25 rounded-pill bg-dark bg-opacity-20 p-1">
                          <button 
                            type="button" 
                            className="btn btn-sm btn-transparent border-0 rounded-circle text-muted p-0 d-flex align-items-center justify-content-center" 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{ width: '28px', height: '28px' }}
                          >
                            <FiMinus size={12} />
                          </button>
                          <span className="px-3 fw-bold text-white">{item.quantity}</span>
                          <button 
                            type="button" 
                            className="btn btn-sm btn-transparent border-0 rounded-circle text-muted p-0 d-flex align-items-center justify-content-center" 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{ width: '28px', height: '28px' }}
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>
                      </div>

                      {/* Subtotal & Delete button */}
                      <div className="col-6 col-sm-2 col-md-2 d-flex flex-column align-items-end justify-content-center">
                        <span className="fw-extrabold text-white mb-1">${(item.price * item.quantity).toFixed(2)}</span>
                        <button 
                          type="button" 
                          onClick={() => removeFromCart(item.id)}
                          className="btn btn-transparent p-0 text-muted hover-danger border-0"
                          aria-label="Remove item"
                        >
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cart Summary */}
            <div className="col-lg-4">
              <div className="card border-0 card-premium p-4 sticky-top" style={{ top: '100px' }}>
                <h4 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>Order Summary</h4>
                
                <div className="d-flex flex-column gap-3 mb-4">
                  <div className="d-flex justify-content-between text-muted fw-semibold">
                    <span>Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>

                  {/* Discount line if coupon applied */}
                  {appliedCoupon && (
                    <div className="d-flex justify-content-between text-success fw-bold">
                      <span className="d-flex align-items-center gap-1">
                        <FiPercent /> Discount ({appliedCoupon.code})
                      </span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="d-flex justify-content-between text-muted fw-semibold">
                    <span>Estimated Tax (8%)</span>
                    <span className="text-white">${tax.toFixed(2)}</span>
                  </div>
                  <div className="d-flex justify-content-between text-muted fw-semibold">
                    <span>Shipping</span>
                    <span className="text-white">{shipping === 0 ? <strong className="text-success">FREE</strong> : `$${shipping.toFixed(2)}`}</span>
                  </div>

                  {shipping > 0 && (
                    <div className="alert alert-warning py-2 px-3 mb-0" style={{ fontSize: '0.75rem', borderRadius: '8px' }}>
                      Add <strong>${(500 - subtotal).toFixed(2)}</strong> more to get Free Shipping!
                    </div>
                  )}
                  <hr className="my-1 border-secondary border-opacity-25" />
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fw-bold text-white fs-5">Grand Total</span>
                    <span className="fw-extrabold text-gradient fs-4">${grandTotal.toFixed(2)}</span>
                  </div>
                </div>

                {/* Promo Code Input Form */}
                <div className="mb-4 pt-3 border-top border-secondary border-opacity-25">
                  <h6 className="fw-bold text-white mb-2 fs-7">Promo Code</h6>
                  {appliedCoupon ? (
                    <div className="d-flex align-items-center justify-content-between bg-white bg-opacity-5 p-2 px-3 rounded-pill border border-success border-opacity-30">
                      <span className="text-success fw-bold fs-7 d-flex align-items-center gap-1">
                        <FiPercent /> {appliedCoupon.code} Applied
                      </span>
                      <button 
                        type="button" 
                        onClick={removeCoupon} 
                        className="btn btn-transparent p-0 text-muted hover-danger border-0 d-flex"
                        aria-label="Remove Coupon"
                      >
                        <FiX size={16} />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyCouponSubmit} className="d-flex gap-2">
                      <input
                        type="text"
                        className="form-control form-control-sm py-2"
                        placeholder="e.g. START10"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                      />
                      <Button type="submit" variant="primary" className="py-2 px-3 rounded-3 btn-sm">
                        Apply
                      </Button>
                    </form>
                  )}
                  <div className="text-muted mt-2 fs-8">
                    Available: <code className="text-warning">START10</code> (10% off), <code className="text-warning">GUITAR20</code> (20% off guitars), <code className="text-warning">FREESHIP</code>
                  </div>
                </div>

                <Link to="/checkout" className="w-100">
                  <Button variant="secondary" className="w-100 py-3 rounded-pill shadow-sm">
                    Proceed to Checkout <FiArrowRight size={18} />
                  </Button>
                </Link>

                <div className="text-center mt-3">
                  <Link to="/shop" className="text-warning fw-bold fs-7 text-decoration-none">
                    Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
