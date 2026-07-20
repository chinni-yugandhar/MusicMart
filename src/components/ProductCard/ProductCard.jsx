import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FiHeart, FiShoppingCart, FiStar, FiEye } from 'react-icons/fi';
import Button from '../Button/Button';
import Modal from '../Modal/Modal';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const [showQuickView, setShowQuickView] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.image);

  const isLiked = isInWishlist(product.id);
  const isLowStock = product.stock > 0 && product.stock <= 3;
  const isOutOfStock = product.stock === 0;

  return (
    <>
      <div className="card h-100 card-premium border-0 position-relative zoom-in">
        {/* Badges */}
        <div className="product-card-badges position-absolute top-0 start-0 m-2 z-3" style={{ pointerEvents: 'none' }}>
          {isOutOfStock ? (
            <span className="badge bg-danger rounded-pill px-2 py-1 fw-bold fs-9 shadow-sm">Out of Stock</span>
          ) : isLowStock ? (
            <span className="badge bg-warning text-dark rounded-pill px-2 py-1 fw-bold fs-9 shadow-sm">Low Stock</span>
          ) : null}
        </div>

        {/* Wishlist Button */}
        <button 
          type="button" 
          onClick={() => toggleWishlist(product)}
          className={`wishlist-toggle-btn shadow-sm d-flex align-items-center justify-content-center position-absolute top-0 end-0 m-2 border-0 rounded-circle ${isLiked ? 'liked' : ''}`}
          aria-label="Add to Wishlist"
        >
          <FiHeart size={14} fill={isLiked ? "var(--color-danger)" : "none"} />
        </button>

        {/* Product Image Wrapper with Hover Overlay */}
        <div className="product-image-wrapper m-2 overflow-hidden d-block position-relative">
          <img 
            src={imgSrc} 
            alt={product.name} 
            className="product-card-image w-100 h-100 object-fit-cover" 
            onError={() => setImgSrc('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop')}
            loading="lazy"
          />
          {/* Translucent Hover Action Overlay */}
          <div className="product-hover-overlay position-absolute top-0 start-0 w-100 h-100 d-flex flex-column align-items-center justify-content-center gap-2 p-2">
            <button 
              type="button" 
              onClick={() => addToCart(product, 1)}
              disabled={isOutOfStock}
              className="btn btn-warning btn-sm w-85 rounded-pill fw-bold py-2 text-dark d-flex align-items-center justify-content-center gap-2 shadow fs-8"
              style={{ backgroundColor: 'var(--accent-color)', borderColor: 'var(--accent-color)', opacity: isOutOfStock ? 0.6 : 1 }}
            >
              <FiShoppingCart size={13} /> {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </button>
            <button 
              type="button" 
              onClick={() => setShowQuickView(true)}
              className="btn btn-outline-light btn-sm w-85 rounded-pill fw-bold py-2 d-flex align-items-center justify-content-center gap-2 shadow fs-8"
            >
              <FiEye size={13} /> Quick View
            </button>
          </div>
        </div>

        {/* Compact Spotify-style Card Body */}
        <div className="card-body d-flex flex-column p-3 pt-1">
          {/* Brand & Category line */}
          <span className="text-uppercase text-muted fw-bold mb-1" style={{ fontSize: '0.65rem', letterSpacing: '0.8px' }}>
            {product.brand} &bull; {product.category}
          </span>

          {/* Product Title */}
          <h6 className="card-title product-title mb-1 text-white">
            <Link to={`/product/${product.id}`} className="text-white hover-primary fw-bold text-decoration-none">
              {product.name}
            </Link>
          </h6>

          {/* Price & Rating Inline details */}
          <div className="d-flex align-items-center justify-content-between mt-1 fs-7">
            <span className="product-price text-gradient">
              ${product.price?.toFixed(2)}
            </span>
            <div className="d-flex align-items-center text-warning gap-1">
              <FiStar fill="var(--color-warning)" size={12} />
              <span className="fw-bold text-white fs-8">{product.rating || "5.0"}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick View Frosted Glass Modal */}
      <Modal
        show={showQuickView}
        title="Instrument Quick View"
        cancelText="Close"
        onClose={() => setShowQuickView(false)}
      >
        <div className="row g-3">
          {/* Image */}
          <div className="col-md-5">
            <div className="bg-dark bg-opacity-20 rounded-3 p-2 text-center border d-flex align-items-center justify-content-center" style={{ height: '180px' }}>
              <img src={imgSrc} alt={product.name} className="img-fluid h-100 object-fit-contain rounded" onError={() => setImgSrc('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop')} />
            </div>
          </div>

          {/* Details */}
          <div className="col-md-7 d-flex flex-column justify-content-between">
            <div>
              <span className="text-uppercase text-warning fw-bold tracking-wider fs-8">{product.brand} &bull; {product.category}</span>
              <h5 className="fw-extrabold text-white mt-1 mb-2">{product.name}</h5>
              <div className="d-flex text-warning align-items-center gap-1 mb-2 fs-7">
                <FiStar fill="var(--color-warning)" size={14} />
                <span className="text-white fw-bold">{product.rating}</span>
                <span className="text-muted">({product.reviews?.length || 0} reviews)</span>
              </div>
              <p className="text-muted fs-8 text-truncate-3" style={{ lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {product.description}
              </p>
            </div>

            <div className="d-flex justify-content-between align-items-center pt-2 border-top border-secondary border-opacity-25 mt-2">
              <span className="fw-extrabold text-gradient fs-4">${product.price?.toFixed(2)}</span>
              <Button
                variant={isOutOfStock ? "light" : "primary"}
                size="sm"
                onClick={() => { addToCart(product, 1); setShowQuickView(false); }}
                disabled={isOutOfStock}
                className="rounded-pill py-2 px-3 gap-2 btn-sm"
              >
                <FiShoppingCart size={14} /> Buy Now
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default ProductCard;
