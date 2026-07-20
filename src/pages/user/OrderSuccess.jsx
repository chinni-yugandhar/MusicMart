import React, { useEffect, useState } from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import Button from '../../components/Button/Button';
import { FiCheckCircle, FiShoppingBag, FiHome, FiDownload } from 'react-icons/fi';
import { jsPDF } from 'jspdf';

const OrderSuccess = () => {
  const location = useLocation();
  const orderId = location.state?.orderId;
  const { orders, fetchOrders } = useProduct();
  const [order, setOrder] = useState(null);

  // Load orders to find details for invoice
  useEffect(() => {
    if (orderId) {
      fetchOrders();
    }
  }, [orderId]);

  useEffect(() => {
    if (orderId && orders.length > 0) {
      const match = orders.find(o => String(o.id) === String(orderId));
      if (match) {
        setOrder(match);
      }
    }
  }, [orders, orderId]);

  // Prevent direct access to order success page
  if (!orderId) {
    return <Navigate to="/" replace />;
  }

  const handleDownloadInvoice = () => {
    if (!order) return;

    const doc = new jsPDF();
    
    // Set brand header background
    doc.setFillColor(11, 15, 25);
    doc.rect(0, 0, 210, 40, 'F');
    
    // Brand title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("MUSICMART", 15, 25);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Premium Musical Instruments Store", 15, 32);
    
    // Invoice label & details
    doc.setTextColor(11, 15, 25);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("SALES INVOICE", 15, 55);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Invoice Number: INV-${order.id}`, 15, 65);
    doc.text(`Date of Purchase: ${order.date}`, 15, 71);
    doc.text(`Payment Gateway Status: Approved (Authorized)`, 15, 77);
    doc.text(`Payment Method: ${order.paymentMethod || 'Credit Card (Mock)'}`, 15, 83);
    
    // Customer card box background
    doc.setFillColor(245, 247, 250);
    doc.rect(14, 90, 182, 30, 'F');
    doc.setDrawColor(220, 224, 230);
    doc.rect(14, 90, 182, 30, 'S');
    
    doc.setFont("helvetica", "bold");
    doc.text("BILLING & DELIVERY DETAILS", 20, 97);
    doc.setFont("helvetica", "normal");
    doc.text(`Name:  ${order.customerName}`, 20, 103);
    doc.text(`Email: ${order.customerEmail}`, 20, 109);
    
    // Wrap address text if it's too long
    const addressLines = doc.splitTextToSize(`Address: ${order.shippingAddress}`, 80);
    doc.text(addressLines, 105, 103);
    
    // Table Header
    doc.setFont("helvetica", "bold");
    doc.text("Instrument Description", 15, 135);
    doc.text("Qty", 130, 135);
    doc.text("Unit Price", 150, 135);
    doc.text("Subtotal", 175, 135);
    doc.line(15, 138, 195, 138);
    
    // Table Content
    doc.setFont("helvetica", "normal");
    let yOffset = 146;
    order.items.forEach(item => {
      const title = item.name.length > 52 ? item.name.substring(0, 49) + "..." : item.name;
      doc.text(title, 15, yOffset);
      doc.text(String(item.quantity), 130, yOffset);
      doc.text(`$${item.price.toFixed(2)}`, 150, yOffset);
      doc.text(`$${(item.price * item.quantity).toFixed(2)}`, 175, yOffset);
      yOffset += 8;
    });
    
    doc.line(15, yOffset, 195, yOffset);
    
    // Total amount row
    doc.setFont("helvetica", "bold");
    doc.text("GRAND TOTAL PAID:", 120, yOffset + 10);
    doc.text(`$${order.total?.toFixed(2)}`, 175, yOffset + 10);
    
    // Receipt notice
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(130, 130, 130);
    doc.text("Thank you for shopping at MusicMart!", 105, yOffset + 25, { align: "center" });
    doc.text("This receipt constitutes proof of mock-payment and holds zero actual billing liability.", 105, yOffset + 30, { align: "center" });
    doc.text("Need support? Contact support@musicmart.com", 105, yOffset + 35, { align: "center" });

    doc.save(`MusicMart_Invoice_${order.id}.pdf`);
  };

  return (
    <div className="container py-5 my-5 d-flex justify-content-center">
      <div className="card border-0 card-premium p-5 text-center fade-in col-lg-7 col-md-9 shadow-lg">
        <div className="d-inline-flex align-items-center justify-content-center bg-success bg-opacity-15 text-success rounded-circle mb-4 mx-auto" style={{ width: '100px', height: '100px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
          <FiCheckCircle size={50} className="text-success" />
        </div>
        
        <h1 className="fw-extrabold display-6 text-white mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
          Order Confirmed!
        </h1>
        
        <div className="alert alert-success d-inline-block px-4 py-2 mb-4 rounded-pill fs-7" role="alert">
          Order Reference: <strong>{orderId}</strong>
        </div>
        
        <p className="text-muted mx-auto mb-4" style={{ maxWidth: '520px' }}>
          Your payment has been successfully authorized and processed. A sales confirmation along with shipping setup guidelines has been updated in your profile dashboard.
        </p>

        {order && (
          <div className="d-flex justify-content-center mb-5">
            <Button 
              type="button"
              variant="primary" 
              onClick={handleDownloadInvoice}
              className="rounded-pill px-4 py-2 d-flex align-items-center gap-2 btn-sm shadow"
            >
              <FiDownload size={16} /> Download Invoice Receipt
            </Button>
          </div>
        )}
        
        <div className="d-flex justify-content-center gap-3 border-top border-secondary border-opacity-25 pt-4">
          <Link to="/orders">
            <Button variant="outline" className="rounded-pill px-4 py-3 btn-sm">
              <FiShoppingBag size={16} /> My Orders
            </Button>
          </Link>
          <Link to="/">
            <Button variant="secondary" className="rounded-pill px-4 py-3 btn-sm">
              <FiHome size={16} /> Store Home
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
