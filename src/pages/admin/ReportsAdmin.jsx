import React from 'react';
import { useProduct } from '../../context/ProductContext';
import Loader from '../../components/Loader/Loader';
import { FiTrendingUp, FiCheckCircle } from 'react-icons/fi';

const ReportsAdmin = () => {
  const { products, orders, loading } = useProduct();

  if (loading) return <Loader />;

  // Group sales by category
  const salesByCategory = {};
  orders.forEach(o => {
    if (o.status !== 'Cancelled') {
      o.items?.forEach(item => {
        // Find product category
        const prod = products.find(p => String(p.id) === String(item.productId));
        const cat = prod?.category || 'accessories';
        
        salesByCategory[cat] = (salesByCategory[cat] || 0) + (item.price * item.quantity);
      });
    }
  });

  const categoryLabels = Object.keys(salesByCategory);
  const categoryValues = Object.values(salesByCategory);
  const maxVal = categoryValues.length > 0 ? Math.max(...categoryValues) : 1;

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Sales Reports
        </h2>
        <span className="text-muted fw-semibold">Visual statistics and store performance summaries</span>
      </div>

      <div className="row g-4">
        {/* Sales by category */}
        <div className="col-lg-6">
          <div className="card border-0 card-premium p-4 h-100">
            <h5 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2">Revenue by Category</h5>
            
            {categoryLabels.length === 0 ? (
              <p className="text-muted py-5 text-center">No sales recorded to generate charts.</p>
            ) : (
              <div className="d-flex flex-column gap-3 py-3">
                {categoryLabels.map((cat, idx) => {
                  const val = salesByCategory[cat];
                  const percentage = ((val / maxVal) * 100).toFixed(0);
                  
                  return (
                    <div key={idx} className="w-100">
                      <div className="d-flex justify-content-between text-capitalize fw-bold text-white fs-7 mb-1">
                        <span>{cat}</span>
                        <span className="text-warning">${val.toFixed(2)}</span>
                      </div>
                      <div className="progress rounded-pill bg-dark bg-opacity-25" style={{ height: '14px' }}>
                        <div 
                           className="progress-bar rounded-pill bg-primary" 
                          role="progressbar" 
                          style={{ width: `${percentage}%` }}
                          aria-valuenow={percentage} 
                          aria-valuemin="0" 
                          aria-valuemax="100"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Quick Analytics Summary */}
        <div className="col-lg-6">
          <div className="card border-0 card-premium p-4 h-100">
            <h5 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2">Sales Breakdown</h5>
            
            <div className="d-flex flex-column gap-4">
              <div className="d-flex align-items-center gap-3">
                <div className="p-3 bg-success-subtle text-success rounded-circle">
                  <FiCheckCircle size={24} />
                </div>
                <div>
                  <h6 className="fw-bold text-white mb-0">Conversion Rate</h6>
                  <span className="text-muted fs-7">Mocked traffic shows a healthy <strong>3.4%</strong> checkout conversion.</span>
                </div>
              </div>

              <div className="d-flex align-items-center gap-3">
                <div className="p-3 bg-info-subtle text-info rounded-circle">
                  <FiTrendingUp size={24} />
                </div>
                <div>
                  <h6 className="fw-bold text-white mb-0">Average Order Value (AOV)</h6>
                  <span className="text-muted fs-7">
                    Current AOV is <strong>
                      ${(orders.reduce((s, o) => s + o.total, 0) / (orders.length || 1)).toFixed(2)}
                    </strong> based on {orders.length} orders.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReportsAdmin;
