import React, { useState } from 'react';
import { useProduct } from '../../context/ProductContext';
import { useForm } from '../../hooks/useForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Modal from '../../components/Modal/Modal';
import EmptyState from '../../components/EmptyState/EmptyState';
import { FiPlus, FiTrash2, FiList } from 'react-icons/fi';

const CategoriesAdmin = () => {
  const { categories, addCategory, deleteCategory } = useProduct();
  
  // Modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [catToDelete, setCatToDelete] = useState(null);
  
  const [loading, setLoading] = useState(false);

  const validate = (values) => {
    const errors = {};
    if (!values.name.trim()) errors.name = 'Category name is required';
    if (!values.slug.trim()) {
      errors.slug = 'Slug is required';
    } else if (!/^[a-z0-9-]+$/.test(values.slug)) {
      errors.slug = 'Slug can only contain lowercase letters, numbers, and dashes';
    }
    if (!values.image.trim()) errors.image = 'Image URL is required';
    return errors;
  };

  const { values, errors, handleChange, resetForm, handleSubmit } = useForm(
    { name: '', slug: '', image: '' },
    validate
  );

  const handleCreateCategory = async (formValues) => {
    setLoading(true);
    try {
      await addCategory({
        name: formValues.name.trim(),
        slug: formValues.slug.trim(),
        image: formValues.image.trim()
      });
      resetForm();
    } catch (err) {
      // Handled in context
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTrigger = (cat) => {
    setCatToDelete(cat);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!catToDelete) return;
    setLoading(true);
    try {
      await deleteCategory(catToDelete.id);
      setShowDeleteModal(false);
      setCatToDelete(null);
    } catch (err) {
      // Handled in context
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Manage Categories
        </h2>
        <span className="text-muted fw-semibold">Configure class types and slug references</span>
      </div>

      <div className="row g-4">
        {/* Category List */}
        <div className="col-lg-7 col-xl-8">
          <div className="card border-0 card-premium p-4">
            <h5 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2">Category Catalog</h5>
            
            {categories.length === 0 ? (
              <EmptyState icon={FiList} title="No Categories Setup" description="Add your first category using the right side form." />
            ) : (
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead style={{ background: 'rgba(255,255,255,0.03)' }}>
                    <tr>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3">Slug</th>
                      <th className="py-3 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {categories.map((cat) => (
                      <tr key={cat.id}>
                        <td className="py-3 px-4">
                          <div className="d-flex align-items-center gap-3">
                            <div className="bg-dark bg-opacity-50 rounded overflow-hidden border" style={{ width: '50px', height: '40px', borderColor: 'rgba(255,255,255,0.08)' }}>
                              <img src={cat.image} alt={cat.name} className="w-100 h-100 object-fit-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=400&auto=format&fit=crop'; }} />
                            </div>
                            <span className="fw-bold text-white">{cat.name}</span>
                          </div>
                        </td>
                        <td className="py-3 text-muted"><code>{cat.slug}</code></td>
                        <td className="py-3 text-center">
                          <button 
                            type="button" 
                            onClick={() => handleDeleteTrigger(cat)}
                            className="btn btn-outline-danger btn-sm rounded-circle p-2 d-flex align-items-center justify-content-center mx-auto" 
                            title="Delete Category"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Add Form */}
        <div className="col-lg-5 col-xl-4">
          <div className="card border-0 card-premium p-4 sticky-top" style={{ top: '100px' }}>
            <h5 className="fw-bold mb-4 text-white border-bottom border-secondary border-opacity-25 pb-2">Add New Category</h5>
            
            <form onSubmit={handleSubmit(handleCreateCategory)}>
              <Input
                label="Category Name"
                name="name"
                placeholder="e.g. Acoustic Guitars"
                value={values.name}
                onChange={handleChange}
                error={errors.name}
                required
              />

              <Input
                label="Slug Reference"
                name="slug"
                placeholder="e.g. acoustic-guitars"
                value={values.slug}
                onChange={handleChange}
                error={errors.slug}
                required
              />

              <Input
                label="Image URL"
                name="image"
                placeholder="https://images.unsplash.com/..."
                value={values.image}
                onChange={handleChange}
                error={errors.image}
                required
              />

              <Button
                type="submit"
                variant="primary"
                loading={loading}
                className="w-100 py-3 rounded-pill mt-3 shadow-sm"
              >
                <FiPlus size={18} /> Create Category
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        show={showDeleteModal}
        title="Delete Category"
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
        loading={loading}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
      >
        <p className="text-muted mb-0">
          Are you sure you want to delete category <strong className="text-dark">{catToDelete?.name}</strong>? All items belonging to this category will lose their catalog reference.
        </p>
      </Modal>
    </div>
  );
};

export default CategoriesAdmin;
