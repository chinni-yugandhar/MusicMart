import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import ProductCard from '../../components/ProductCard/ProductCard';
import Loader from '../../components/Loader/Loader';
import EmptyState from '../../components/EmptyState/EmptyState';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';
import { FiSearch } from 'react-icons/fi';

const SearchProducts = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { products, loading } = useProduct();

  if (loading) {
    return <Loader fullPage />;
  }

  // Filter products based on query matching name, brand or description
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.brand.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="pb-5">
      <Breadcrumb items={[
        { label: 'Shop', link: '/shop' },
        { label: `Search: "${query}"`, link: `/search?q=${query}` }
      ]} />

      <div className="container py-3">
        <div className="mb-4 d-flex align-items-center gap-2">
          <FiSearch size={24} className="text-warning animate-bounce" />
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Search Results
          </h2>
          <span className="text-muted fw-semibold">
            ({filteredProducts.length} items found for "{query}")
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="card-premium py-5">
            <EmptyState
              icon={FiSearch}
              title="No Results Match"
              description={`We couldn't find any instruments matching "${query}". Try searching for categories like guitar, piano, synth or brand names like Fender, Yamaha.`}
              actionText="Return to Shop"
              actionLink="/shop"
            />
          </div>
        ) : (
          <div className="row g-3">
            {filteredProducts.map((prod) => (
              <div className="col-sm-6 col-md-4 col-xl-3 fade-in" key={prod.id}>
                <ProductCard product={prod} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchProducts;
