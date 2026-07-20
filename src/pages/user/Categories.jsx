import React from 'react';
import { useProduct } from '../../context/ProductContext';
import CategoryCard from '../../components/CategoryCard/CategoryCard';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

const Categories = () => {
  const { categories, loading } = useProduct();

  if (loading) {
    return <Loader fullPage />;
  }

  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'Categories', link: '/categories' }]} />
      
      <div className="container py-3">
        <div className="text-center mb-5 fade-in">
          <h2 className="display-5 fw-extrabold text-gradient" style={{ fontFamily: 'var(--font-heading)' }}>Explore Collections</h2>
          <p className="text-muted">Find the perfect class of instruments for your musical expression.</p>
        </div>

        {categories.length === 0 ? (
          <EmptyState title="No Categories Available" />
        ) : (
          <div className="row g-4">
            {categories.map((cat) => (
              <div className="col-sm-6 col-md-4 col-lg-4 fade-in" key={cat.id}>
                <CategoryCard category={cat} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Categories;
