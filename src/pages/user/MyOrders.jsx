import React, { useState } from 'react';
import { useProduct } from '../../context/ProductContext';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Modal from '../../components/Modal/Modal';
import Button from '../../components/Button/Button';
import { FiShoppingBag, FiInfo, FiDownload, FiMusic } from 'react-icons/fi';
import { jsPDF } from 'jspdf';

const MyOrders = () => {
  const { orders, loading } = useProduct();
  const [showModal, setShowModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Filters to display current logged-in customer's orders
  // (In real setup it filters by user. Here we fetch mock orders which belong to everyone since we're using a single local instance)
  const myOrders = orders; 

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return <span className="badge bg-success bg-opacity-15 text-success rounded-pill px-3 py-2 fw-bold" style={{ border: '1px solid rgba(16, 185, 129, 0.2)' }}>Delivered</span>;
      case 'Shipped':
        return <span className="badge bg-info bg-opacity-15 text-info rounded-pill px-3 py-2 fw-bold" style={{ border: '1px solid rgba(59, 130, 246, 0.2)' }}>Shipped</span>;
      case 'Cancelled':
        return <span className="badge bg-danger bg-opacity-15 text-danger rounded-pill px-3 py-2 fw-bold" style={{ border: '1px solid rgba(239, 68, 68, 0.2)' }}>Cancelled</span>;
      default:
        return <span className="badge bg-warning bg-opacity-15 text-warning rounded-pill px-3 py-2 fw-bold" style={{ border: '1px solid rgba(245, 158, 11, 0.2)' }}>Pending</span>;
    }
  };

  const handleOpenDetails = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleDownloadInvoice = (order) => {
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

  if (loading) {
    return <Loader fullPage />;
  }

  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'My Orders', link: '/orders' }]} />

      <div className="container py-3">
        <div className="d-flex align-items-center gap-2 mb-4 border-bottom border-secondary border-opacity-25 pb-2">
          <FiShoppingBag size={24} className="text-warning" />
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            My Orders
          </h2>
          <span className="text-muted fw-semibold">({myOrders.length} orders placed)</span>
        </div>

        {myOrders.length === 0 ? (
          <div className="card-premium py-5">
            <EmptyState
              icon={FiShoppingBag}
              title="No Orders Placed Yet"
              description="It looks like you haven't bought any instruments yet. Browse the shop and find your rhythm!"
              actionText="Browse Shop"
              actionLink="/shop"
            />
          </div>
        ) : (
          <div className="card-premium fade-in">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th className="py-3 px-4 text-white">Order ID</th>
                    <th className="py-3 text-white">Date</th>
                    <th className="py-3 text-white">Shipping Address</th>
                    <th className="py-3 text-end text-white">Total Amount</th>
                    <th className="py-3 text-center text-white">Status</th>
                    <th className="py-3 text-center text-white">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="py-3 px-4 fw-bold text-white">{order.id}</td>
                      <td className="py-3 text-muted">{order.date}</td>
                      <td className="py-3 text-muted text-truncate" style={{ maxWidth: '250px' }}>{order.shippingAddress}</td>
                      <td className="py-3 text-end fw-extrabold text-gradient">${order.total?.toFixed(2)}</td>
                      <td className="py-3 text-center">{getStatusBadge(order.status)}</td>
                      <td className="py-3 text-center">
                        <button 
                          type="button" 
                          onClick={() => handleOpenDetails(order)}
                          className="btn btn-warning btn-sm d-inline-flex align-items-center gap-1 rounded-pill px-3 fw-bold"
                        >
                          <FiInfo size={14} /> Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Order Details Modal */}
      <Modal
        show={showModal}
        title={`Order Details: ${selectedOrder?.id}`}
        cancelText="Close"
        onClose={() => setShowModal(false)}
      >
        {selectedOrder && (
          <div>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <span className="text-muted fs-8 d-block fw-bold text-uppercase tracking-wider">Customer Details</span>
                <span className="text-white fw-semibold d-block">{selectedOrder.customerName}</span>
                <span className="text-muted fs-7 d-block">{selectedOrder.customerEmail}</span>
              </div>
              <div className="col-md-6">
                <span className="text-muted fs-8 d-block fw-bold text-uppercase tracking-wider">Delivery Details</span>
                <span className="text-white fw-semibold d-block">Status: {selectedOrder.status}</span>
                <span className="text-muted fs-7 d-block text-truncate" style={{ maxWidth: '220px' }}>{selectedOrder.shippingAddress}</span>
              </div>
            </div>

            <h6 className="fw-bold mb-3 border-bottom border-secondary border-opacity-25 pb-2 text-white d-flex align-items-center gap-1">
              <FiMusic className="text-warning" /> Purchased Instruments
            </h6>
            
            <div className="d-flex flex-column gap-2 mb-4 max-height-filters overflow-auto" style={{ maxHeight: '180px' }}>
              {selectedOrder.items?.map((item, idx) => (
                <div key={idx} className="d-flex justify-content-between align-items-center fs-7">
                  <span className="text-light fw-medium">{item.name} <span className="text-muted">x {item.quantity}</span></span>
                  <span className="fw-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="d-flex justify-content-between align-items-center bg-dark bg-opacity-25 border border-secondary border-opacity-15 p-3 rounded-3 mt-3 mb-4">
              <span className="fw-bold text-muted">Total Paid ({selectedOrder.paymentMethod || 'Card'})</span>
              <span className="fw-extrabold text-gradient fs-4">${selectedOrder.total?.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-end gap-2 border-top border-secondary border-opacity-25 pt-3">
              <Button 
                type="button" 
                variant="primary" 
                onClick={() => handleDownloadInvoice(selectedOrder)}
                className="btn-sm rounded-pill d-flex align-items-center gap-1"
              >
                <FiDownload size={14} /> Download Invoice
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default MyOrders;
