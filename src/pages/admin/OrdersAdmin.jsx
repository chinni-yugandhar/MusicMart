import React, { useState, useEffect } from 'react';
import { useProduct } from '../../context/ProductContext';
import Loader from '../../components/Loader/Loader';
import Modal from '../../components/Modal/Modal';
import EmptyState from '../../components/EmptyState/EmptyState';
import { FiShoppingBag, FiInfo, FiCheckSquare } from 'react-icons/fi';

const OrdersAdmin = () => {
  const { orders, fetchOrders, updateOrderStatus, loading } = useProduct();
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [statusLoading, setStatusLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <Loader />;

  // Filter orders
  const filteredOrders = orders.filter(o => 
    statusFilter === 'All' ? true : o.status === statusFilter
  );

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return <span className="badge bg-success-subtle text-success-emphasis rounded-pill px-3 py-2 fw-bold">Delivered</span>;
      case 'Shipped':
        return <span className="badge bg-info-subtle text-info-emphasis rounded-pill px-3 py-2 fw-bold">Shipped</span>;
      case 'Cancelled':
        return <span className="badge bg-danger-subtle text-danger-emphasis rounded-pill px-3 py-2 fw-bold">Cancelled</span>;
      default:
        return <span className="badge bg-warning-subtle text-warning-emphasis rounded-pill px-3 py-2 fw-bold">Pending</span>;
    }
  };

  const handleOpenDetails = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleStatusChange = async (newStatus) => {
    if (!selectedOrder) return;
    setStatusLoading(true);
    try {
      await updateOrderStatus(selectedOrder.id, newStatus);
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    } catch (err) {
      // Handled in context
    } finally {
      setStatusLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Manage Orders
          </h2>
          <span className="text-muted fw-semibold">Track shipping states and update order status</span>
        </div>
      </div>

      {/* Filter toolbar */}
      <div className="card-premium p-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-4">
        <div className="d-flex align-items-center gap-2 w-100 max-width-filters" style={{ maxWidth: '300px' }}>
          <label className="fw-bold text-muted text-nowrap mb-0 fs-7">Status Filter</label>
          <select 
            className="form-select shadow-sm rounded-3"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All States</option>
            <option value="Pending">Pending</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
        <div className="text-muted fw-semibold text-nowrap" style={{ fontSize: '0.9rem' }}>
          Total Match: {filteredOrders.length} Orders
        </div>
      </div>

      {/* Orders Table */}
      {filteredOrders.length === 0 ? (
        <div className="card-premium py-5">
          <EmptyState
            icon={FiShoppingBag}
            title="No Orders Match"
            description="We couldn't find any orders matching this status filter."
            actionText="Show All Orders"
            onActionClick={() => setStatusFilter('All')}
          />
        </div>
      ) : (
        <div className="card border-0 card-premium overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Date</th>
                  <th className="py-3 text-end">Total Amount</th>
                  <th className="py-3 text-center">Status</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id}>
                    <td className="py-3 px-4 fw-bold text-white">{order.id}</td>
                    <td className="py-3">
                      <div className="fw-semibold text-white">{order.customerName}</div>
                      <small className="text-muted">{order.customerEmail}</small>
                    </td>
                    <td className="py-3 text-muted">{order.date}</td>
                    <td className="py-3 text-end fw-extrabold text-white">${order.total?.toFixed(2)}</td>
                    <td className="py-3 text-center">{getStatusBadge(order.status)}</td>
                    <td className="py-3 text-center">
                      <button 
                        type="button" 
                        onClick={() => handleOpenDetails(order)}
                        className="btn btn-secondary-custom btn-sm d-inline-flex align-items-center gap-1 rounded-pill px-3 fw-bold text-dark"
                      >
                        <FiInfo size={14} /> Update Status
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Status details modal */}
      <Modal
        show={showModal}
        title={`Manage Order: ${selectedOrder?.id}`}
        cancelText="Close"
        onClose={() => setShowModal(false)}
      >
        {selectedOrder && (
          <div>
            <div className="mb-4">
              <h6 className="fw-bold mb-2">Change Shipping Status</h6>
              <div className="d-flex flex-wrap gap-2">
                <button 
                  type="button"
                  onClick={() => handleStatusChange('Pending')}
                  className={`btn btn-sm rounded-pill px-3 ${selectedOrder.status === 'Pending' ? 'btn-warning text-dark' : 'btn-outline-warning'}`}
                  disabled={statusLoading}
                >
                  Pending
                </button>
                <button 
                  type="button"
                  onClick={() => handleStatusChange('Shipped')}
                  className={`btn btn-sm rounded-pill px-3 ${selectedOrder.status === 'Shipped' ? 'btn-info text-white' : 'btn-outline-info'}`}
                  disabled={statusLoading}
                >
                  Shipped
                </button>
                <button 
                  type="button"
                  onClick={() => handleStatusChange('Delivered')}
                  className={`btn btn-sm rounded-pill px-3 ${selectedOrder.status === 'Delivered' ? 'btn-success text-white' : 'btn-outline-success'}`}
                  disabled={statusLoading}
                >
                  Delivered
                </button>
                <button 
                  type="button"
                  onClick={() => handleStatusChange('Cancelled')}
                  className={`btn btn-sm rounded-pill px-3 ${selectedOrder.status === 'Cancelled' ? 'btn-danger text-white' : 'btn-outline-danger'}`}
                  disabled={statusLoading}
                >
                  Cancelled
                </button>
              </div>
            </div>

            <h6 className="fw-bold mb-3 border-bottom pb-2">Order Summary</h6>
            <div className="d-flex flex-column gap-2 mb-4 max-height-filters overflow-auto" style={{ maxHeight: '180px' }}>
              {selectedOrder.items?.map((item, idx) => (
                <div key={idx} className="d-flex justify-content-between align-items-center fs-7">
                  <span className="text-white fw-semibold">{item.name} <span className="text-muted">x {item.quantity}</span></span>
                  <span className="fw-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="bg-dark bg-opacity-25 p-3 rounded-3 mt-3 border" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <span className="text-muted fs-8 d-block fw-bold uppercase mb-1">Shipping Address</span>
              <p className="text-white mb-0 fs-7">{selectedOrder.shippingAddress}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default OrdersAdmin;
