import React, { useEffect, useState } from 'react';
import { useProduct } from '../../context/ProductContext';
import { apiService } from '../../services/api';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import { Link } from 'react-router-dom';
import { FiBox, FiShoppingBag, FiUsers, FiDollarSign, FiAlertCircle } from 'react-icons/fi';

const Dashboard = () => {
  const { products, orders, loading, fetchOrders } = useProduct();
  const [customersCount, setCustomersCount] = useState(0);

  useEffect(() => {
    fetchOrders();
    const fetchCustomers = async () => {
      try {
        const users = await apiService.getUsers();
        const customers = users.filter(u => u.role === 'customer');
        setCustomersCount(customers.length);
      } catch (err) {
        // Handled silently
      }
    };
    fetchCustomers();
  }, []);

  if (loading) return <Loader />;

  // Dashboard Stats Calculations
  const totalProducts = products.length;
  const totalOrders = orders.length;
  
  const revenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, curr) => sum + curr.total, 0);

  const lowStockProducts = products.filter(p => p.stock <= 3);
  const recentOrders = orders.slice(0, 5);

  return (
    <div className="fade-in">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Dashboard
        </h2>
        <span className="text-muted fw-semibold">Overview & Real-time Stats</span>
      </div>

      {/* Stats Cards Row */}
      <div className="row g-4 mb-5">
        {/* Total Products */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 card-premium p-4 d-flex flex-row align-items-center gap-3">
            <div className="p-3 bg-primary-subtle text-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
              <FiBox size={24} />
            </div>
            <div>
              <span className="text-muted fw-bold uppercase fs-8 d-block mb-1">Total Products</span>
              <h3 className="fw-extrabold mb-0 text-white">{totalProducts}</h3>
            </div>
          </div>
        </div>

        {/* Total Orders */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 card-premium p-4 d-flex flex-row align-items-center gap-3">
            <div className="p-3 bg-warning-subtle text-warning-emphasis rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
              <FiShoppingBag size={24} />
            </div>
            <div>
              <span className="text-muted fw-bold uppercase fs-8 d-block mb-1">Total Orders</span>
              <h3 className="fw-extrabold mb-0 text-white">{totalOrders}</h3>
            </div>
          </div>
        </div>

        {/* Total Customers */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 card-premium p-4 d-flex flex-row align-items-center gap-3">
            <div className="p-3 bg-success-subtle text-success-emphasis rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
              <FiUsers size={24} />
            </div>
            <div>
              <span className="text-muted fw-bold uppercase fs-8 d-block mb-1">Customers</span>
              <h3 className="fw-extrabold mb-0 text-white">{customersCount}</h3>
            </div>
          </div>
        </div>

        {/* Revenue */}
        <div className="col-sm-6 col-xl-3">
          <div className="card border-0 card-premium p-4 d-flex flex-row align-items-center gap-3">
            <div className="p-3 bg-info-subtle text-info-emphasis rounded-circle d-flex align-items-center justify-content-center" style={{ width: '60px', height: '60px' }}>
              <FiDollarSign size={24} />
            </div>
            <div>
              <span className="text-muted fw-bold uppercase fs-8 d-block mb-1">Revenue</span>
              <h3 className="fw-extrabold mb-0 text-white">${revenue.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Main dashboard content grids */}
      <div className="row g-4">
        {/* Recent Orders */}
        <div className="col-lg-8">
          <div className="card border-0 card-premium p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
              <h5 className="fw-bold mb-0 text-white">Recent Orders</h5>
              <Link to="/admin/orders" className="text-warning fw-bold text-decoration-none fs-7">View All</Link>
            </div>

            {recentOrders.length === 0 ? (
              <EmptyState title="No Orders" description="No orders have been placed yet." />
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0 fs-7">
                  <thead>
                    <tr>
                      <th className="py-2">Order ID</th>
                      <th className="py-2">Customer</th>
                      <th className="py-2 text-end">Total</th>
                      <th className="py-2 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.map(order => (
                      <tr key={order.id}>
                        <td className="py-2 fw-bold text-white">{order.id}</td>
                        <td className="py-2 text-muted">{order.customerName}</td>
                        <td className="py-2 text-end fw-bold text-white">${order.total.toFixed(2)}</td>
                        <td className="py-2 text-center">
                          <span className={`badge rounded-pill px-2 py-1 ${
                            order.status === 'Delivered' ? 'bg-success-subtle text-success-emphasis' :
                            order.status === 'Shipped' ? 'bg-info-subtle text-info-emphasis' :
                            order.status === 'Cancelled' ? 'bg-danger-subtle text-danger-emphasis' :
                            'bg-warning-subtle text-warning-emphasis'
                          }`}>
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="col-lg-4">
          <div className="card border-0 card-premium p-4 h-100">
            <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
              <h5 className="fw-bold mb-0 text-white">Low Stock Alert</h5>
              <Link to="/admin/products" className="text-warning fw-bold text-decoration-none fs-7">Manage</Link>
            </div>

            {lowStockProducts.length === 0 ? (
              <div className="text-center py-4">
                <span className="fs-1 d-block mb-2">🎉</span>
                <p className="text-success fw-bold mb-0">All instruments are well stocked!</p>
              </div>
            ) : (
              <div className="d-flex flex-column gap-3 overflow-auto max-height-filters" style={{ maxHeight: '255px' }}>
                {lowStockProducts.map(p => (
                  <div key={p.id} className="d-flex align-items-center justify-content-between bg-dark bg-opacity-25 p-3 rounded-3 border-start border-4 border-warning">
                    <div className="d-flex gap-2 align-items-center w-70">
                      <div className="bg-dark bg-opacity-50 rounded p-1 text-center border" style={{ width: '40px', height: '40px', borderColor: 'rgba(255,255,255,0.08)' }}>
                        <img src={p.image} alt={p.name} className="img-fluid h-100 object-fit-contain" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }} />
                      </div>
                      <div className="text-truncate">
                        <span className="fw-bold d-block text-truncate fs-7" style={{ maxWidth: '140px' }}>{p.name}</span>
                        <span className="text-muted fs-8">{p.brand}</span>
                      </div>
                    </div>
                    <span className="badge bg-danger rounded-pill px-2 py-1 fw-bold fs-8 d-flex align-items-center gap-1">
                      <FiAlertCircle /> {p.stock} Left
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
