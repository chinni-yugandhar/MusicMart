import React, { useState } from 'react';
import { useProduct } from '../../context/ProductContext';
import SearchBar from '../../components/SearchBar/SearchBar';
import Pagination from '../../components/Pagination/Pagination';
import EmptyState from '../../components/EmptyState/EmptyState';
import Modal from '../../components/Modal/Modal';
import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiPlus, FiBox } from 'react-icons/fi';

const Products = () => {
  const { products, deleteProduct, loading } = useProduct();
  const [searchText, setSearchText] = useState('');
  
  // Modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter products
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchText.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchText.toLowerCase()) ||
    p.category.toLowerCase().includes(searchText.toLowerCase())
  );

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  const handleDeleteTrigger = (product) => {
    setProductToDelete(product);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;
    setActionLoading(true);
    try {
      await deleteProduct(productToDelete.id);
      setShowDeleteModal(false);
      setProductToDelete(null);
      // Adjust page if deletion left current page empty
      if (paginatedProducts.length === 1 && currentPage > 1) {
        setCurrentPage(currentPage - 1);
      }
    } catch (err) {
      // Handled in context
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-3 mb-4">
        <div>
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Manage Products
          </h2>
          <span className="text-muted fw-semibold">Add, update, or remove instruments from catalog</span>
        </div>
        
        <Link to="/admin/products/add">
          <button type="button" className="btn btn-secondary-custom fw-bold d-flex align-items-center gap-2 rounded-pill px-4 py-2 shadow-sm">
            <FiPlus size={18} /> Add Product
          </button>
        </Link>
      </div>

      {/* Toolbar */}
      <div className="card-premium p-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 mb-4">
        <div className="w-100 flex-grow-1">
          <SearchBar
            value={searchText}
            onChange={(val) => { setSearchText(val); setCurrentPage(1); }}
            onClear={() => { setSearchText(''); setCurrentPage(1); }}
            placeholder="Search instruments by name, brand, category..."
          />
        </div>
        <div className="text-muted fw-semibold text-nowrap" style={{ fontSize: '0.9rem' }}>
          Total Products: {filteredProducts.length}
        </div>
      </div>

      {/* Products Table */}
      {paginatedProducts.length === 0 ? (
        <div className="card-premium py-5">
          <EmptyState
            icon={FiBox}
            title="No Instruments Found"
            description="We couldn't find any instruments matching your search query."
            actionText="Clear Search"
            onActionClick={() => setSearchText('')}
          />
        </div>
      ) : (
        <>
          <div className="card border-0 card-premium overflow-hidden">
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                  <tr>
                    <th className="py-3 px-4">Instrument</th>
                    <th className="py-3">Brand</th>
                    <th className="py-3">Category</th>
                    <th className="py-3 text-end">Price</th>
                    <th className="py-3 text-center">Stock</th>
                    <th className="py-3 text-center">Rating</th>
                    <th className="py-3 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedProducts.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 px-4">
                        <div className="d-flex align-items-center gap-3">
                          <div className="bg-dark bg-opacity-50 rounded p-1 text-center border" style={{ width: '50px', height: '50px', borderColor: 'rgba(255,255,255,0.08)' }}>
                            <img src={p.image} alt={p.name} className="img-fluid h-100 object-fit-contain" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }} />
                          </div>
                          <span className="fw-bold text-white text-truncate" style={{ maxWidth: '240px' }} title={p.name}>
                            {p.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 text-muted fw-semibold">{p.brand}</td>
                      <td className="py-3 text-muted text-capitalize">{p.category}</td>
                      <td className="py-3 text-end fw-extrabold text-white">${p.price.toFixed(2)}</td>
                      <td className="py-3 text-center">
                        <span className={`badge rounded-pill px-3 py-2 fw-bold ${
                          p.stock === 0 ? 'bg-danger-subtle text-danger-emphasis' :
                          p.stock <= 3 ? 'bg-warning-subtle text-warning-emphasis' :
                          'bg-success-subtle text-success-emphasis'
                        }`}>
                          {p.stock === 0 ? 'Out of Stock' : `${p.stock} units`}
                        </span>
                      </td>
                      <td className="py-3 text-center fw-bold text-warning">⭐ {p.rating}</td>
                      <td className="py-3 text-center">
                        <div className="d-inline-flex gap-2">
                          <Link to={`/admin/products/edit/${p.id}`} className="btn btn-outline-warning btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" title="Edit Product">
                            <FiEdit2 size={14} />
                          </Link>
                          <button 
                            type="button" 
                            onClick={() => handleDeleteTrigger(p)}
                            className="btn btn-outline-danger btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center" 
                            title="Delete Product"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => setCurrentPage(page)}
          />
        </>
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        show={showDeleteModal}
        title="Delete Instrument"
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        loading={actionLoading}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      >
        <p className="text-muted mb-0">
          Are you sure you want to delete <strong className="text-dark">{productToDelete?.name}</strong>? This action is permanent and cannot be undone.
        </p>
      </Modal>
    </div>
  );
};

export default Products;
