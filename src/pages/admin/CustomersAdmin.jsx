import React, { useState, useEffect } from 'react';
import { apiService } from '../../services/api';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import { FiUsers, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const CustomersAdmin = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await apiService.getUsers();
        // Filter out admins if you only want to show customers
        const customers = data.filter(u => u.role === 'customer');
        setUsers(customers);
      } catch (err) {
        // Handled silently
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Customer Directory
        </h2>
        <span className="text-muted fw-semibold">Manage and inspect registered customer accounts</span>
      </div>

      {users.length === 0 ? (
        <div className="card-premium py-5">
          <EmptyState icon={FiUsers} title="No Customers Found" description="There are no registered customer accounts in database." />
        </div>
      ) : (
        <div className="card border-0 card-premium overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                <tr>
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3">Email Address</th>
                  <th className="py-3">Phone Number</th>
                  <th className="py-3">Default Shipping Address</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3 px-4">
                      <div className="d-flex align-items-center gap-3">
                        <div className="bg-warning text-dark fw-bold rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px', fontSize: '1rem' }}>
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="fw-bold text-white">{u.name}</span>
                      </div>
                    </td>
                    <td className="py-3 text-muted">
                      <FiMail className="me-2" />
                      {u.email}
                    </td>
                    <td className="py-3 text-muted">
                      {u.phone ? (
                        <>
                          <FiPhone className="me-2" />
                          {u.phone}
                        </>
                      ) : (
                        <em className="text-muted-custom">Not Provided</em>
                      )}
                    </td>
                    <td className="py-3 text-muted text-truncate" style={{ maxWidth: '260px' }}>
                      {u.address ? (
                        <>
                          <FiMapPin className="me-2" />
                          {u.address}
                        </>
                      ) : (
                        <em className="text-muted-custom">Not Provided</em>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomersAdmin;
