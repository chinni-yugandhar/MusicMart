import React from 'react';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import ProductCard from '../../components/ProductCard/ProductCard';
import EmptyState from '../../components/EmptyState/EmptyState';
import { FiHeart } from 'react-icons/fi';

const Wishlist = () => {
  const { wishlist } = useWishlist();

  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'Wishlist', link: '/wishlist' }]} />

      <div className="container py-3">
        <div className="d-flex align-items-center gap-2 mb-4">
          <FiHeart size={24} className="text-danger" fill="var(--color-danger)" />
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            My Wishlist
          </h2>
          <span className="text-muted fw-semibold">({wishlist.length} Saved Gear)</span>
        </div>

        {wishlist.length === 0 ? (
          <div className="card-premium py-5">
            <EmptyState
              icon={FiHeart}
              title="Your Wishlist is Empty"
              description="Save your favorite instruments here to watch them or buy them later."
              actionText="Browse Instruments"
              actionLink="/shop"
            />
          </div>
        ) : (
          <div className="row g-4">
            {wishlist.map((prod) => (
              <div className="col-sm-6 col-md-4 col-lg-3 fade-in" key={prod.id}>
                <ProductCard product={prod} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
