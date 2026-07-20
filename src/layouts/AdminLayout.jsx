import React, { useState } from 'react';
import { Outlet, Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiGrid, FiBox, FiList, FiTrendingUp, FiShoppingBag, FiUsers, 
  FiMessageSquare, FiSettings, FiUser, FiLogOut, FiHome, FiMenu, FiX 
} from 'react-icons/fi';
import ToastContainer from '../components/Toast/ToastContainer';
import './Layouts.css';

const AdminLayout = () => {
  const { currentUser, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-wrapper d-flex min-vh-100">
      {/* Sidebar */}
      <aside className={`admin-sidebar shadow-lg d-flex flex-column z-3 ${sidebarOpen ? 'open' : 'closed'}`}>
        {/* Brand */}
        <div className="p-4 border-bottom border-secondary border-opacity-25 d-flex align-items-center justify-content-between">
          <Link to="/admin" className="d-flex align-items-center gap-2 text-decoration-none text-light">
            <span className="fs-4">🎵</span>
            <span className="fw-extrabold fs-5 h-auto text-white" style={{ fontFamily: 'var(--font-heading)' }}>
              Music<span className="text-warning">Mart</span> <small className="fs-7 text-muted">Admin</small>
            </span>
          </Link>
          <button 
            type="button" 
            className="btn btn-transparent p-0 text-muted hover-light d-lg-none"
            onClick={() => setSidebarOpen(false)}
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-grow-1 py-3 overflow-auto">
          <ul className="nav flex-column gap-1">
            <li>
              <NavLink end className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin">
                <FiGrid size={18} /> <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/products">
                <FiBox size={18} /> <span>Products</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/categories">
                <FiList size={18} /> <span>Categories</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/orders">
                <FiShoppingBag size={18} /> <span>Orders</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/customers">
                <FiUsers size={18} /> <span>Customers</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/reviews">
                <FiMessageSquare size={18} /> <span>Reviews</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/reports">
                <FiTrendingUp size={18} /> <span>Reports</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/settings">
                <FiSettings size={18} /> <span>Settings</span>
              </NavLink>
            </li>
            <li>
              <NavLink className={({ active }) => `nav-link d-flex align-items-center gap-3 ${active ? 'active' : ''}`} to="/admin/profile">
                <FiUser size={18} /> <span>Profile</span>
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* Footer Actions */}
        <div className="p-3 border-top border-secondary border-opacity-25 d-flex flex-column gap-2">
          <Link to="/" className="btn btn-outline-light btn-sm d-flex align-items-center justify-content-center gap-2 py-2">
            <FiHome size={16} /> <span>Storefront</span>
          </Link>
          <button 
            onClick={handleLogout} 
            className="btn btn-danger btn-sm d-flex align-items-center justify-content-center gap-2 py-2"
          >
            <FiLogOut size={16} /> <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace Content Area */}
      <div className="admin-content-area flex-grow-1 d-flex flex-column min-vh-100 overflow-hidden">
        {/* Header Dashboard Nav */}
        <header className="admin-header px-4 py-3 d-flex align-items-center justify-content-between" style={{ backgroundColor: 'var(--bg-navbar)', borderBottom: 'var(--glass-border)' }}>
          <div className="d-flex align-items-center gap-3">
            <button 
              type="button" 
              className="btn btn-transparent p-2 d-flex align-items-center justify-content-center border-0 shadow-sm text-light"
              style={{ backgroundColor: 'var(--primary-light)' }}
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <FiMenu size={20} />
            </button>
            <h4 className="mb-0 fw-extrabold text-gradient fs-5 d-none d-sm-inline">Control Panel</h4>
          </div>

          {/* Admin Avatar */}
          <div className="d-flex align-items-center gap-3">
            <div className="text-end d-none d-md-block">
              <h6 className="mb-0 fw-bold text-white">{currentUser?.name}</h6>
              <span className="badge bg-warning-subtle text-warning-emphasis fw-bold rounded-pill px-2" style={{ fontSize: '0.7rem' }}>Administrator</span>
            </div>
            <Link to="/admin/profile" className="rounded-circle overflow-hidden shadow-sm d-block">
              <div 
                className="bg-warning text-dark fw-bold d-flex align-items-center justify-content-center" 
                style={{ width: '40px', height: '40px', fontSize: '1rem' }}
              >
                {currentUser?.name?.charAt(0).toUpperCase()}
              </div>
            </Link>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="admin-main-container flex-grow-1 p-4 overflow-auto">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
};

export default AdminLayout;
