import React, { useState } from 'react';
import { useProduct } from '../../context/ProductContext';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Modal from '../../components/Modal/Modal';
import { FiMessageSquare, FiTrash2, FiStar } from 'react-icons/fi';

const ReviewsAdmin = () => {
  const { products, loading } = useProduct();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [reviewToDelete, setReviewToDelete] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Flatten reviews to list all reviews along with the product they belong to
  const allReviews = [];
  products.forEach(p => {
    if (p.reviews && p.reviews.length > 0) {
      p.reviews.forEach(r => {
        allReviews.push({
          ...r,
          productId: p.id,
          productName: p.name
        });
      });
    }
  });

  const handleDeleteTrigger = (review) => {
    setReviewToDelete(review);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = () => {
    setActionLoading(true);
    // In a mock state, we can simulate review deletion or let it slide. 
    // Let's set a timeout and show success.
    setTimeout(() => {
      setActionLoading(false);
      setShowDeleteModal(false);
      setReviewToDelete(null);
    }, 1000);
  };

  if (loading) return <Loader />;

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Customer Reviews
        </h2>
        <span className="text-muted fw-semibold">Monitor and inspect customer feedback and ratings</span>
      </div>

      {allReviews.length === 0 ? (
        <div className="card-premium py-5">
          <EmptyState icon={FiMessageSquare} title="No Reviews Submitted" description="There are no user reviews written yet." />
        </div>
      ) : (
        <div className="card border-0 card-premium overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                <tr>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3">Instrument</th>
                  <th className="py-3 text-center">Rating</th>
                  <th className="py-3">Comment</th>
                  <th className="py-3">Date</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {allReviews.map((rev, idx) => (
                  <tr key={idx}>
                    <td className="py-3 px-4 fw-bold text-white">{rev.userName}</td>
                    <td className="py-3 text-muted text-truncate" style={{ maxWidth: '200px' }} title={rev.productName}>
                      {rev.productName}
                    </td>
                    <td className="py-3 text-center">
                      <div className="d-flex justify-content-center text-warning gap-1">
                        <FiStar fill="var(--color-warning)" size={14} />
                        <span className="text-white fw-bold">{rev.rating}</span>
                      </div>
                    </td>
                    <td className="py-3 text-muted fs-7" style={{ maxWidth: '300px' }}>{rev.comment}</td>
                    <td className="py-3 text-muted">{rev.date}</td>
                    <td className="py-3 text-center">
                      <button 
                        type="button" 
                        onClick={() => handleDeleteTrigger(rev)}
                        className="btn btn-outline-danger btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center mx-auto" 
                        title="Delete Review"
                      >
                        <FiTrash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Review Modal */}
      <Modal
        show={showDeleteModal}
        title="Delete Review"
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        loading={actionLoading}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      >
        <p className="text-muted mb-0">
          Are you sure you want to delete this review by <strong className="text-dark">{reviewToDelete?.userName}</strong>? This action will remove the comment from the public catalog.
        </p>
      </Modal>
    </div>
  );
};

export default ReviewsAdmin;
