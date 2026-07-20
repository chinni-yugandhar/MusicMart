import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useProduct } from '../../context/ProductContext';
import { useForm } from '../../hooks/useForm';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiCreditCard, FiCheckCircle, FiPercent } from 'react-icons/fi';

const Checkout = () => {
  const { cart, getCartTotal, clearCart, appliedCoupon, getDiscountAmount, getShippingFee } = useCart();
  const { currentUser } = useAuth();
  const { placeOrder } = useProduct();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // If cart is empty, redirect back to cart
  if (cart.length === 0) {
    return <Navigate to="/cart" replace />;
  }

  const subtotal = getCartTotal();
  const discount = getDiscountAmount(subtotal);
  const taxableAmount = Math.max(0, subtotal - discount);
  const tax = taxableAmount * 0.08; // 8% mock tax
  const shipping = getShippingFee(subtotal);
  const grandTotal = taxableAmount + tax + shipping;

  const validate = (values) => {
    const errors = {};
    if (!values.fullName) errors.fullName = 'Full name is required';
    if (!values.email) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = 'Invalid email address';
    }
    if (!values.address) errors.address = 'Shipping address is required';
    if (!values.city) errors.city = 'City is required';
    if (!values.zipCode) errors.zipCode = 'ZIP code is required';
    if (!values.phone) errors.phone = 'Phone number is required';
    
    // Simple Card validations if selected
    if (values.paymentMethod === 'card') {
      if (!values.cardNumber) errors.cardNumber = 'Card number is required';
      if (!values.cardExpiry) errors.cardExpiry = 'Expiry is required';
      if (!values.cardCvv) errors.cardCvv = 'CVV is required';
    }
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    {
      fullName: currentUser?.name || '',
      email: currentUser?.email || '',
      address: currentUser?.address || '',
      city: '',
      zipCode: '',
      phone: currentUser?.phone || '',
      paymentMethod: 'card',
      cardNumber: '',
      cardExpiry: '',
      cardCvv: ''
    },
    validate
  );

  const handleCheckoutSubmit = async (formValues) => {
    setLoading(true);
    
    // Construct Order structure
    const orderData = {
      customerName: formValues.fullName,
      customerEmail: formValues.email,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        productId: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: Number(grandTotal.toFixed(2)),
      status: "Pending",
      shippingAddress: `${formValues.address}, ${formValues.city}, ${formValues.zipCode}`,
      paymentMethod: formValues.paymentMethod === 'card' ? 'Credit Card' : 'PayPal'
    };

    // Simulate authorization processing with the bank gateway
    setTimeout(async () => {
      try {
        const createdOrder = await placeOrder(orderData);
        clearCart();
        // Redirect to success page, passing the order id via route state
        navigate('/order-success', { state: { orderId: createdOrder.id } });
      } catch (err) {
        // Handled in context
      } finally {
        setLoading(false);
      }
    }, 2000);
  };

  return (
    <div className="pb-5">
      <Breadcrumb items={[
        { label: 'Shopping Cart', link: '/cart' },
        { label: 'Checkout', link: '/checkout' }
      ]} />

      <div className="container py-3">
        <div className="row g-4">
          {/* Shipping & Payment Forms */}
          <div className="col-lg-8">
            <div className="card border-0 card-premium p-4 mb-4 fade-in">
              <h4 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>Shipping Details</h4>
              
              <form onSubmit={handleSubmit(handleCheckoutSubmit)}>
                <div className="row">
                  <div className="col-md-6">
                    <Input
                      label="Full Name"
                      name="fullName"
                      placeholder="John Doe"
                      value={values.fullName}
                      onChange={handleChange}
                      error={errors.fullName}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      placeholder="john@example.com"
                      value={values.email}
                      onChange={handleChange}
                      error={errors.email}
                      required
                    />
                  </div>
                </div>

                <Input
                  label="Shipping Address"
                  name="address"
                  placeholder="Street address, apartment, suite"
                  value={values.address}
                  onChange={handleChange}
                  error={errors.address}
                  required
                />

                <div className="row">
                  <div className="col-md-6">
                    <Input
                      label="City"
                      name="city"
                      placeholder="city name"
                      value={values.city}
                      onChange={handleChange}
                      error={errors.city}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <Input
                      label="ZIP / Postal Code"
                      name="zipCode"
                      placeholder="000000"
                      value={values.zipCode}
                      onChange={handleChange}
                      error={errors.zipCode}
                      required
                    />
                  </div>
                </div>

                <Input
                  label="Phone Number"
                  name="phone"
                  placeholder="123-456-7890"
                  value={values.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  required
                />

                <h4 className="fw-bold my-4 pt-3 border-top border-secondary border-opacity-25 text-white" style={{ fontFamily: 'var(--font-heading)' }}>Payment Information</h4>
                
                {/* Method selector */}
                <div className="d-flex gap-3 mb-4">
                  <div className="form-check p-3 border border-secondary border-opacity-25 rounded-3 d-flex align-items-center gap-2 flex-grow-1 bg-dark bg-opacity-20">
                    <input 
                      className="form-check-input ms-0 me-2" 
                      type="radio" 
                      name="paymentMethod" 
                      id="pay-card" 
                      value="card"
                      checked={values.paymentMethod === 'card'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label fw-bold text-white d-flex align-items-center gap-2 cursor-pointer" htmlFor="pay-card">
                      <FiCreditCard /> Credit / Debit Card
                    </label>
                  </div>
                  <div className="form-check p-3 border border-secondary border-opacity-25 rounded-3 d-flex align-items-center gap-2 flex-grow-1 bg-dark bg-opacity-20">
                    <input 
                      className="form-check-input ms-0 me-2" 
                      type="radio" 
                      name="paymentMethod" 
                      id="pay-paypal" 
                      value="paypal"
                      checked={values.paymentMethod === 'paypal'}
                      onChange={handleChange}
                    />
                    <label className="form-check-label fw-bold text-white d-flex align-items-center gap-2 cursor-pointer" htmlFor="pay-paypal">
                      💳 PayPal (Mock)
                    </label>
                  </div>
                </div>

                {values.paymentMethod === 'card' && (
                  <div className="row fade-in">
                    <div className="col-12 mb-3">
                      <div className="alert alert-info py-2 px-3 mb-0" style={{ fontSize: '0.8rem', borderRadius: '12px', background: 'rgba(59, 130, 246, 0.08)', border: '1px solid rgba(59, 130, 246, 0.2)', color: '#60a5fa' }}>
                        🔒 <strong>Test Payment Active:</strong> You can input mock details. Use <strong>4242 4242 4242 4242</strong> with any future expiry date and a random CVV to process this order.
                      </div>
                    </div>
                    <div className="col-12">
                      <Input
                        label="Card Number"
                        name="cardNumber"
                        placeholder="4242 4242 4242 4242"
                        value={values.cardNumber}
                        onChange={handleChange}
                        error={errors.cardNumber}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <Input
                        label="Expiry Date"
                        name="cardExpiry"
                        placeholder="12/28"
                        value={values.cardExpiry}
                        onChange={handleChange}
                        error={errors.cardExpiry}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <Input
                        label="Security Code (CVV)"
                        name="cardCvv"
                        placeholder="123"
                        value={values.cardCvv}
                        onChange={handleChange}
                        error={errors.cardCvv}
                        required
                      />
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  variant="secondary"
                  loading={loading}
                  className="w-100 py-3 rounded-pill shadow mt-4"
                >
                  <FiCheckCircle size={18} /> Place Order Now (${grandTotal.toFixed(2)})
                </Button>
              </form>
            </div>
          </div>

          {/* Cart review Summary */}
          <div className="col-lg-4">
            <div className="card border-0 card-premium p-4">
              <h4 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Order Items ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h4>

              <div className="d-flex flex-column gap-3 mb-4 overflow-auto max-height-filters" style={{ maxHeight: '250px' }}>
                {cart.map((item) => (
                  <div key={item.id} className="d-flex justify-content-between align-items-center">
                    <div className="d-flex gap-2 align-items-center w-75">
                      <div className="bg-dark bg-opacity-20 rounded p-1 text-center" style={{ width: '40px', height: '40px' }}>
                        <img src={item.image} alt={item.name} className="img-fluid h-100 object-fit-contain" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }} />
                      </div>
                      <div className="text-truncate">
                        <span className="fw-bold d-block text-truncate fs-7 text-white" style={{ maxWidth: '180px' }}>{item.name}</span>
                        <span className="text-muted fs-8">Qty: {item.quantity} &bull; ${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                    <span className="fw-bold text-white fs-7">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <hr className="my-3 border-secondary border-opacity-25" />

              <div className="d-flex flex-column gap-2 mb-2 fs-7">
                <div className="d-flex justify-content-between text-muted fw-semibold">
                  <span>Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>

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
                <hr className="my-2 border-secondary border-opacity-25" />
                <div className="d-flex justify-content-between align-items-center fw-bold">
                  <span className="fw-bold text-white fs-6">Grand Total</span>
                  <span className="fw-extrabold text-gradient fs-5">${grandTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
