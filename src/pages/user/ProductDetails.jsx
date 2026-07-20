import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { useAuth } from '../../context/AuthContext';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import { FiHeart, FiShoppingCart, FiStar, FiChevronRight } from 'react-icons/fi';

const ProductDetails = () => {
  const { id } = useParams();
  const { products, addReview, loading } = useProduct();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { currentUser, isAuthenticated } = useAuth();

  const [qty, setQty] = useState(1);
  const [product, setProduct] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [imgSrc, setImgSrc] = useState('');

  useEffect(() => {
    if (products.length > 0) {
      const found = products.find(p => String(p.id) === String(id));
      setProduct(found || null);
      if (found) {
        setImgSrc(found.image);
      }
    }
  }, [id, products]);

  if (loading) return <Loader fullPage />;
  if (!product) {
    return (
      <div className="container py-5">
        <EmptyState 
          title="Instrument Not Found" 
          description="We couldn't find the instrument you are looking for."
          actionText="Back to Shop"
          actionLink="/shop"
        />
      </div>
    );
  }

  const isLiked = isInWishlist(product.id);
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 3;

  // Filter related products
  const relatedProducts = products
    .filter(p => p.category === product.category && String(p.id) !== String(product.id))
    .slice(0, 4);

  const handleQtyChange = (type) => {
    if (type === 'inc') {
      if (qty < product.stock) setQty(qty + 1);
    } else {
      if (qty > 1) setQty(qty - 1);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;

    const review = {
      userName: currentUser.name,
      rating: Number(reviewRating),
      comment: reviewComment.trim(),
      date: new Date().toISOString().split('T')[0]
    };

    try {
      await addReview(product.id, review);
      setReviewComment('');
      setReviewRating(5);
    } catch (err) {
      // Handled in context
    }
  };

  return (
    <div className="pb-5">
      {/* Breadcrumb */}
      <Breadcrumb items={[
        { label: 'Shop', link: '/shop' },
        { label: product.category, link: `/shop?category=${product.category}` },
        { label: product.name, link: `/product/${product.id}` }
      ]} />

      <div className="container py-3">
        {/* Core details layout */}
        <div className="row g-5 card-premium p-4 mb-5 fade-in">
          {/* Product image */}
          <div className="col-lg-6">
            <div className="product-details-image rounded-4 overflow-hidden d-flex align-items-center justify-content-center p-3 border border-secondary border-opacity-25" style={{ minHeight: '400px', backgroundColor: '#0b0f19' }}>
              <img 
                src={imgSrc} 
                alt={product.name} 
                className="img-fluid object-fit-contain rounded-4 w-100" 
                onError={() => setImgSrc('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop')}
                style={{ maxHeight: '420px', transition: 'all 0.5s ease' }}
              />
            </div>
          </div>

          {/* Details Column */}
          <div className="col-lg-6 d-flex flex-column justify-content-between">
            <div>
              {/* Badges */}
              <div className="d-flex gap-2 align-items-center mb-3">
                <span className="text-uppercase text-warning fw-bold tracking-wider" style={{ fontSize: '0.8rem' }}>
                  {product.brand} &bull; {product.category}
                </span>
                {isOutOfStock ? (
                  <span className="badge bg-danger rounded-pill px-3 py-1">Out of Stock</span>
                ) : isLowStock ? (
                  <span className="badge bg-warning text-dark rounded-pill px-3 py-1">Only {product.stock} units left!</span>
                ) : (
                  <span className="badge bg-success text-light rounded-pill px-3 py-1">In Stock</span>
                )}
              </div>

              {/* Title */}
              <h1 className="fw-extrabold display-6 mb-3" style={{ fontFamily: 'var(--font-heading)' }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div className="d-flex align-items-center gap-2 mb-4">
                <div className="d-flex text-warning">
                  <FiStar fill="var(--color-warning)" size={18} />
                  <span className="fw-bold text-white ms-1 fs-5">{product.rating}</span>
                </div>
                <span className="text-muted">|</span>
                <span className="text-muted">({product.reviews?.length || 0} reviews)</span>
              </div>

              {/* Description */}
              <p className="text-muted leading-relaxed mb-4">{product.description}</p>

              {/* Price Tag */}
              <div className="mb-4 bg-dark bg-opacity-20 p-3 rounded-4 d-inline-block border border-secondary border-opacity-10">
                <span className="text-muted fs-7 d-block fw-semibold mb-1">Total Price</span>
                <span className="fw-extrabold text-gradient fs-2">${product.price?.toFixed(2)}</span>
              </div>
            </div>

            {/* Actions: Add to Cart and Qty */}
            <div className="mt-4 pt-3 border-top border-secondary border-opacity-25 d-flex flex-wrap align-items-center gap-3">
              {!isOutOfStock && (
                <div className="d-flex align-items-center border border-secondary border-opacity-25 rounded-pill bg-dark bg-opacity-20 p-1">
                  <button 
                    type="button" 
                    className="btn btn-sm btn-transparent border-0 rounded-circle text-muted" 
                    onClick={() => handleQtyChange('dec')}
                    disabled={qty <= 1}
                    style={{ width: '36px', height: '36px' }}
                  >
                    -
                  </button>
                  <span className="px-3 fw-bold text-white fs-5">{qty}</span>
                  <button 
                    type="button" 
                    className="btn btn-sm btn-transparent border-0 rounded-circle text-muted" 
                    onClick={() => handleQtyChange('inc')}
                    disabled={qty >= product.stock}
                    style={{ width: '36px', height: '36px' }}
                  >
                    +
                  </button>
                </div>
              )}

              <Button
                variant={isOutOfStock ? "light" : "primary"}
                onClick={() => addToCart(product, qty)}
                disabled={isOutOfStock}
                className="rounded-pill py-3 px-4 flex-grow-1"
              >
                <FiShoppingCart size={18} />
                <span>{isOutOfStock ? "Out of Stock" : "Add to Cart"}</span>
              </Button>

              <button
                type="button"
                onClick={() => toggleWishlist(product)}
                className={`btn border-2 rounded-circle p-3 d-flex align-items-center justify-content-center ${
                  isLiked ? 'btn-danger text-white border-danger' : 'btn-outline-dark'
                }`}
                style={{ width: '54px', height: '54px' }}
              >
                <FiHeart size={20} fill={isLiked ? "#fff" : "none"} />
              </button>
            </div>
          </div>
        </div>

        {/* Specifications Tab & Review Tab */}
        <div className="row g-4 mb-5">
          {/* Tech Specs */}
          <div className="col-lg-6">
            <div className="card-premium p-4 h-100">
              <h4 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Technical Specifications
              </h4>
              <table className="table table-striped table-hover mb-0">
                <tbody>
                  {product.specs && Object.entries(product.specs).map(([key, val]) => (
                    <tr key={key}>
                      <td className="fw-bold text-muted w-40 py-3">{key}</td>
                      <td className="text-white py-3">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Customer Reviews & Submission */}
          <div className="col-lg-6">
            <div className="card-premium p-4 h-100">
              <h4 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                Reviews ({product.reviews?.length || 0})
              </h4>

              {/* Reviews List */}
              <div className="reviews-list-container max-height-filters overflow-auto mb-4 pe-2" style={{ maxHeight: '300px' }}>
                {product.reviews?.length === 0 ? (
                  <p className="text-muted py-4 text-center">No reviews yet. Be the first to review this instrument!</p>
                ) : (
                  product.reviews.map((rev) => (
                    <div className="review-item bg-dark bg-opacity-25 border border-secondary border-opacity-15 p-3 rounded-3 mb-3" key={rev.id}>
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <h6 className="fw-bold text-white mb-0">{rev.userName}</h6>
                        <span className="text-muted fs-8">{rev.date}</span>
                      </div>
                      <div className="d-flex text-warning mb-2">
                        {[...Array(5)].map((_, i) => (
                          <FiStar key={i} fill={i < rev.rating ? "var(--color-warning)" : "none"} size={14} />
                        ))}
                      </div>
                      <p className="text-muted mb-0 fs-7" style={{ lineHeight: '1.4' }}>{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Write review */}
              <div className="pt-3 border-top">
                <h6 className="fw-bold mb-3">Add Your Review</h6>
                {isAuthenticated ? (
                  <form onSubmit={handleReviewSubmit}>
                    <div className="mb-3">
                      <label className="form-label fw-bold text-muted mb-2">Rating</label>
                      <select 
                        className="form-select"
                        value={reviewRating}
                        onChange={(e) => setReviewRating(Number(e.target.value))}
                      >
                        <option value="5">5 Stars (Excellent)</option>
                        <option value="4">4 Stars (Good)</option>
                        <option value="3">3 Stars (Average)</option>
                        <option value="2">2 Stars (Poor)</option>
                        <option value="1">1 Star (Terrible)</option>
                      </select>
                    </div>
                    <Input
                      label="Comment"
                      name="comment"
                      type="textarea"
                      placeholder="Write your review detail..."
                      value={reviewComment}
                      onChange={(e) => setReviewComment(e.target.value)}
                      rows={3}
                      required
                    />
                    <Button type="submit" variant="primary" className="py-2 px-4 rounded-3 btn-sm">
                      Submit Review
                    </Button>
                  </form>
                ) : (
                  <div className="alert alert-warning text-center fw-medium py-3 mb-0" style={{ borderRadius: '12px' }}>
                    Please <Link to="/login" className="text-dark fw-bold text-decoration-underline">Sign In</Link> to submit review comments.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <div className="related-products-section pt-3">
            <h3 className="fw-extrabold text-gradient mb-4 pb-2 border-bottom" style={{ fontFamily: 'var(--font-heading)' }}>
              Related Products
            </h3>
            <div className="row g-4">
              {relatedProducts.map(p => (
                <div className="col-sm-6 col-md-3 fade-in" key={p.id}>
                  <div className="card h-100 card-premium border-0 position-relative zoom-in">
                    <Link to={`/product/${p.id}`} className="product-image-wrapper overflow-hidden d-block" style={{ height: '180px' }}>
                      <img src={p.image} alt={p.name} className="product-card-image w-100 h-100 object-fit-cover" />
                    </Link>
                    <div className="card-body p-3">
                      <h6 className="card-title text-truncate fw-bold mb-1">
                        <Link to={`/product/${p.id}`} className="text-dark hover-primary">{p.name}</Link>
                      </h6>
                      <div className="d-flex justify-content-between align-items-center mt-2">
                        <span className="text-gradient fw-bold">${p.price?.toFixed(2)}</span>
                        <div className="d-flex text-warning align-items-center gap-1 fs-7">
                          <FiStar fill="var(--color-warning)" size={12} />
                          <span className="text-dark fw-bold">{p.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
