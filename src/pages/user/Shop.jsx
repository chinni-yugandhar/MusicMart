import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import SearchBar from '../../components/SearchBar/SearchBar';
import Filter from '../../components/Filter/Filter';
import ProductCard from '../../components/ProductCard/ProductCard';
import Pagination from '../../components/Pagination/Pagination';
import EmptyState from '../../components/EmptyState/EmptyState';
import Loader from '../../components/Loader/Loader';
import Breadcrumb from '../../components/Breadcrumb/Breadcrumb';

const Shop = () => {
  const { products, loading } = useProduct();
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [priceRange, setPriceRange] = useState(3000);
  const [sortBy, setSortBy] = useState('default');

  // Pagination States
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Sync Category from URL query parameter
  useEffect(() => {
    const catParam = searchParams.get('category');
    if (catParam) {
      setSelectedCategory(catParam);
    } else {
      setSelectedCategory('');
    }
  }, [searchParams]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearchText('');
    setSelectedCategory('');
    setSelectedBrand('');
    setPriceRange(3000);
    setSortBy('default');
    setCurrentPage(1);
    setSearchParams({}); // Clear query parameters
  };

  if (loading) {
    return <Loader fullPage />;
  }

  // Filter Logic
  let filteredProducts = products.filter((prod) => {
    const matchesSearch = 
      prod.name.toLowerCase().includes(searchText.toLowerCase()) || 
      prod.description.toLowerCase().includes(searchText.toLowerCase());
      
    const matchesCategory = 
      selectedCategory === '' ? true : prod.category.toLowerCase() === selectedCategory.toLowerCase();
      
    const matchesBrand = 
      selectedBrand === '' ? true : prod.brand.toLowerCase() === selectedBrand.toLowerCase();
      
    const matchesPrice = 
      prod.price <= priceRange;

    return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
  });

  // Sorting Logic
  if (sortBy === 'price-asc') {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filteredProducts.sort((a, b) => b.rating - a.rating);
  }

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pb-5">
      <Breadcrumb items={[{ label: 'Shop', link: '/shop' }]} />

      <div className="container py-3">
        <div className="row g-4">
          {/* Filters Sidebar */}
          <div className="col-lg-3">
            <Filter
              selectedCategory={selectedCategory}
              setSelectedCategory={(val) => { setSelectedCategory(val); setCurrentPage(1); }}
              selectedBrand={selectedBrand}
              setSelectedBrand={(val) => { setSelectedBrand(val); setCurrentPage(1); }}
              priceRange={priceRange}
              setPriceRange={(val) => { setPriceRange(val); setCurrentPage(1); }}
              sortBy={sortBy}
              setSortBy={(val) => { setSortBy(val); setCurrentPage(1); }}
              onReset={handleResetFilters}
            />
          </div>

          {/* Product Listing Area */}
          <div className="col-lg-9 d-flex flex-column gap-4">
            {/* Top Toolbar: Search and Summary */}
            <div className="card-premium p-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
              <div className="w-100 flex-grow-1">
                <SearchBar
                  value={searchText}
                  onChange={(val) => { setSearchText(val); setCurrentPage(1); }}
                  onClear={() => { setSearchText(''); setCurrentPage(1); }}
                  placeholder="Search brand, model, specifications..."
                />
              </div>
              <div className="text-muted fw-semibold text-nowrap" style={{ fontSize: '0.9rem' }}>
                Showing {filteredProducts.length} Instruments
              </div>
            </div>

            {/* Product Grid */}
            {paginatedProducts.length === 0 ? (
              <div className="card-premium py-5">
                <EmptyState
                  title="No Instruments Match"
                  description="We couldn't find any instruments matching your selected filters. Try clearing some selections."
                  actionText="Reset All Filters"
                  onActionClick={handleResetFilters}
                />
              </div>
            ) : (
              <>
                <div className="row g-3">
                  {paginatedProducts.map((prod) => (
                    <div className="col-sm-6 col-md-4 col-xl-3 fade-in" key={prod.id}>
                      <ProductCard product={prod} />
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={handlePageChange}
                />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
