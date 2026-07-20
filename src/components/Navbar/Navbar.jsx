import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FiShoppingCart, FiHeart, FiUser, FiSearch, FiLogOut, FiMenu, FiX, FiShield } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { currentUser, isAuthenticated, isAdmin, logout } = useAuth();
  const { getCartCount } = useCart();
  const { wishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setMenuOpen(false);
    }
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark-custom sticky-top py-3">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand fw-extrabold d-flex align-items-center gap-2" to="/">
          <span className="text-warning fs-3">🎵</span>
          <span className="brand-text">Music<span className="text-warning">Mart</span></span>
        </Link>

        {/* Mobile togglers */}
        <div className="d-flex align-items-center gap-3 d-lg-none">
          <Link to="/wishlist" className="position-relative text-light">
            <FiHeart size={22} />
            {wishlist.length > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="position-relative text-light me-2">
            <FiShoppingCart size={22} />
            {getCartCount() > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                {getCartCount()}
              </span>
            )}
          </Link>
          <button 
            className="navbar-toggler border-0 p-0 text-light" 
            type="button" 
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>

        {/* Menu Items */}
        <div className={`collapse navbar-collapse justify-content-between ${menuOpen ? 'show' : ''}`}>
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-1 gap-lg-3 mt-3 mt-lg-0">
            <li className="nav-item">
              <NavLink className={({ active }) => `nav-link fw-semibold ${active ? 'active text-warning' : 'text-light-50'}`} to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ active }) => `nav-link fw-semibold ${active ? 'active text-warning' : 'text-light-50'}`} to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ active }) => `nav-link fw-semibold ${active ? 'active text-warning' : 'text-light-50'}`} to="/categories" onClick={() => setMenuOpen(false)}>Categories</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ active }) => `nav-link fw-semibold ${active ? 'active text-warning' : 'text-light-50'}`} to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className={({ active }) => `nav-link fw-semibold ${active ? 'active text-warning' : 'text-light-50'}`} to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
            </li>
          </ul>

          {/* Search bar */}
          <form className="d-flex position-relative nav-search-form my-2 my-lg-0 mx-lg-4" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="form-control nav-search-input bg-light-custom text-white border-0 py-2 ps-3 pe-5"
              placeholder="Search instruments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="btn position-absolute end-0 top-0 h-100 text-light border-0 d-flex align-items-center justify-content-center px-3">
              <FiSearch size={18} />
            </button>
          </form>

          {/* Right utilities (Cart, Wishlist, User Profile) */}
          <div className="d-none d-lg-flex align-items-center gap-4">
            <Link to="/wishlist" className="position-relative text-light hover-warning transition-fast">
              <FiHeart size={22} />
              {wishlist.length > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                  {wishlist.length}
                </span>
              )}
            </Link>
            
            <Link to="/cart" className="position-relative text-light hover-warning transition-fast">
              <FiShoppingCart size={22} />
              {getCartCount() > 0 && (
                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark" style={{ fontSize: '0.65rem' }}>
                  {getCartCount()}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="dropdown">
                <button className="btn btn-transparent text-light border-0 d-flex align-items-center gap-2 p-0 dropdown-toggle" type="button" id="userDropdown" data-bs-toggle="dropdown" aria-expanded="false">
                  <div className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '32px', height: '32px', fontSize: '0.9rem' }}>
                    {currentUser.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="fw-semibold d-none d-xl-inline">{currentUser.name}</span>
                </button>
                <ul className="dropdown-menu dropdown-menu-end shadow border-0 mt-2" aria-labelledby="userDropdown" style={{ borderRadius: '12px' }}>
                  {isAdmin ? (
                    <li>
                      <Link className="dropdown-menu-item d-flex align-items-center gap-2 px-3 py-2 text-dark" to="/admin">
                        <FiShield className="text-primary" /> Admin Panel
                      </Link>
                    </li>
                  ) : (
                    <>
                      <li>
                        <Link className="dropdown-menu-item d-flex align-items-center gap-2 px-3 py-2 text-dark" to="/profile">
                          <FiUser /> Profile
                        </Link>
                      </li>
                      <li>
                        <Link className="dropdown-menu-item d-flex align-items-center gap-2 px-3 py-2 text-dark" to="/orders">
                          📦 My Orders
                        </Link>
                      </li>
                    </>
                  )}
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button className="dropdown-menu-item btn-transparent border-0 w-100 text-start d-flex align-items-center gap-2 px-3 py-2 text-danger" onClick={logout}>
                      <FiLogOut /> Logout
                    </button>
                  </li>
                </ul>
              </div>
            ) : (
              <Link to="/login-options" className="btn btn-outline-warning fw-semibold px-4 rounded-pill">
                Sign In
              </Link>
            )}
          </div>

          {/* Mobile Utilities (Accordion Style Menu Items for authenticated user) */}
          {menuOpen && (
            <div className="d-lg-none mt-3 pt-3 border-top border-secondary">
              {isAuthenticated ? (
                <div className="d-flex flex-column gap-2 text-light">
                  <div className="d-flex align-items-center gap-2 mb-2 px-2">
                    <div className="bg-warning text-dark rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '40px', height: '40px' }}>
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">{currentUser.name}</h6>
                      <small className="text-muted">{currentUser.email}</small>
                    </div>
                  </div>
                  {isAdmin ? (
                    <Link to="/admin" className="nav-link px-2 fw-semibold d-flex align-items-center gap-2" onClick={() => setMenuOpen(false)}>
                      <FiShield size={18} /> Admin Dashboard
                    </Link>
                  ) : (
                    <>
                      <Link to="/profile" className="nav-link px-2 fw-semibold" onClick={() => setMenuOpen(false)}>Profile Settings</Link>
                      <Link to="/orders" className="nav-link px-2 fw-semibold" onClick={() => setMenuOpen(false)}>My Orders</Link>
                    </>
                  )}
                  <button className="btn btn-danger btn-sm text-start d-flex align-items-center gap-2 mt-2" onClick={() => { logout(); setMenuOpen(false); }}>
                    <FiLogOut size={16} /> Logout
                  </button>
                </div>
              ) : (
                <Link to="/login-options" className="btn btn-warning w-100 fw-bold py-2 rounded-pill mt-2" onClick={() => setMenuOpen(false)}>
                  Sign In
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
