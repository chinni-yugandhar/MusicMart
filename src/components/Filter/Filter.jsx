import React from 'react';
import { useProduct } from '../../context/ProductContext';
import './Filter.css';

const Filter = ({
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  onReset
}) => {
  const { categories, products } = useProduct();

  // Extract unique brands from catalog products
  const brands = [...new Set(products.map(p => p.brand))].filter(Boolean);

  return (
    <div className="filter-panel p-4 card-premium">
      <div className="d-flex align-items-center justify-content-between mb-4 pb-2 border-bottom border-secondary border-opacity-25">
        <h5 className="fw-bold mb-0 text-white">Filters</h5>
        <button 
          type="button" 
          onClick={onReset} 
          className="btn btn-sm btn-link text-warning fw-bold text-decoration-none p-0"
        >
          Reset All
        </button>
      </div>

      {/* Sort By */}
      <div className="mb-4">
        <h6 className="fw-bold text-white mb-3">Sort By</h6>
        <select 
          className="form-select shadow-sm border-light-subtle rounded-3"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="default">Default</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Categories */}
      <div className="mb-4">
        <h6 className="fw-bold text-white mb-3">Categories</h6>
        <div className="d-flex flex-column gap-2 max-height-filters overflow-auto">
          <div className="form-check">
            <input 
              className="form-check-input filter-checkbox" 
              type="radio" 
              name="filter-category" 
              id="cat-all" 
              checked={selectedCategory === ''}
              onChange={() => setSelectedCategory('')}
            />
            <label className="form-check-label fw-semibold text-muted" htmlFor="cat-all">
              All Categories
            </label>
          </div>
          {categories.map((cat) => (
            <div className="form-check" key={cat.id}>
              <input 
                className="form-check-input filter-checkbox" 
                type="radio" 
                name="filter-category" 
                id={`cat-${cat.slug}`} 
                checked={selectedCategory === cat.slug}
                onChange={() => setSelectedCategory(cat.slug)}
              />
              <label className="form-check-label fw-semibold text-muted" htmlFor={`cat-${cat.slug}`}>
                {cat.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-4">
        <div className="d-flex justify-content-between mb-2">
          <h6 className="fw-bold text-white mb-0">Max Price</h6>
          <span className="fw-bold text-warning">${priceRange}</span>
        </div>
        <input 
          type="range" 
          className="form-range filter-slider" 
          min="0" 
          max="3000" 
          step="50"
          value={priceRange} 
          onChange={(e) => setPriceRange(Number(e.target.value))}
        />
        <div className="d-flex justify-content-between text-muted fs-7">
          <span>$0</span>
          <span>$3,000+</span>
        </div>
      </div>

      {/* Brands */}
      <div className="mb-2">
        <h6 className="fw-bold text-white mb-3">Brands</h6>
        <div className="d-flex flex-column gap-2 max-height-filters overflow-auto">
          <div className="form-check">
            <input 
              className="form-check-input filter-checkbox" 
              type="radio" 
              name="filter-brand" 
              id="brand-all" 
              checked={selectedBrand === ''}
              onChange={() => setSelectedBrand('')}
            />
            <label className="form-check-label fw-semibold text-muted" htmlFor="brand-all">
              All Brands
            </label>
          </div>
          {brands.map((brand, idx) => (
            <div className="form-check" key={idx}>
              <input 
                className="form-check-input filter-checkbox" 
                type="radio" 
                name="filter-brand" 
                id={`brand-${brand}`} 
                checked={selectedBrand === brand}
                onChange={() => setSelectedBrand(brand)}
              />
              <label className="form-check-label fw-semibold text-muted" htmlFor={`brand-${brand}`}>
                {brand}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Filter;
