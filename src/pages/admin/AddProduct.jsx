import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import { useForm } from '../../hooks/useForm';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiSave, FiChevronLeft, FiPlus, FiTrash2 } from 'react-icons/fi';

const AddProduct = () => {
  const { categories, addProduct } = useProduct();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Specs state: array of { key: '', value: '' }
  const [specs, setSpecs] = useState([
    { key: 'Body Material', value: '' },
    { key: 'Neck Material', value: '' }
  ]);

  const handleAddSpecRow = () => {
    setSpecs([...specs, { key: '', value: '' }]);
  };

  const handleRemoveSpecRow = (index) => {
    const updated = specs.filter((_, idx) => idx !== index);
    setSpecs(updated);
  };

  const handleSpecChange = (index, field, val) => {
    const updated = specs.map((spec, idx) => 
      idx === index ? { ...spec, [field]: val } : spec
    );
    setSpecs(updated);
  };

  const validate = (values) => {
    const errors = {};
    if (!values.name) errors.name = 'Product name is required';
    if (!values.brand) errors.brand = 'Brand is required';
    if (!values.category) errors.category = 'Category is required';
    if (!values.price || isNaN(values.price) || Number(values.price) <= 0) {
      errors.price = 'Please enter a valid price greater than 0';
    }
    if (!values.stock || isNaN(values.stock) || Number(values.stock) < 0) {
      errors.stock = 'Please enter a valid stock level';
    }
    if (!values.image) errors.image = 'Image URL is required';
    if (!values.description) errors.description = 'Description is required';
    return errors;
  };

  const { values, errors, handleChange, handleSubmit } = useForm(
    {
      name: '',
      brand: '',
      category: categories[0]?.slug || '',
      price: '',
      stock: '',
      image: '',
      description: '',
      isFeatured: false
    },
    validate
  );

  const handleProductSubmit = async (formValues) => {
    setLoading(true);

    // Format specs into object
    const formattedSpecs = {};
    specs.forEach(spec => {
      if (spec.key.trim() && spec.value.trim()) {
        formattedSpecs[spec.key.trim()] = spec.value.trim();
      }
    });

    const newProduct = {
      name: formValues.name,
      brand: formValues.brand,
      category: formValues.category,
      price: parseFloat(formValues.price),
      stock: parseInt(formValues.stock),
      image: formValues.image,
      description: formValues.description,
      isFeatured: formValues.isFeatured,
      specs: formattedSpecs
    };

    try {
      await addProduct(newProduct);
      navigate('/admin/products');
    } catch (err) {
      // Handled in context
    } finally {
      setLoading(false);
    }
  };

  const categoryOptions = categories.map(cat => ({
    value: cat.slug,
    label: cat.name
  }));

  return (
    <div className="fade-in">
      {/* Header */}
      <div className="d-flex align-items-center gap-3 mb-4">
        <Link to="/admin/products" className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center border shadow-sm">
          <FiChevronLeft size={20} />
        </Link>
        <div>
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Add Instrument
          </h2>
          <span className="text-muted fw-semibold">Scaffold new instrument metadata</span>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-xl-9">
          <div className="card border-0 card-premium p-4">
            <form onSubmit={handleSubmit(handleProductSubmit)}>
              <div className="row">
                <div className="col-md-6">
                  <Input
                    label="Instrument Name"
                    name="name"
                    placeholder="e.g. Fender Custom Stratocaster"
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <Input
                    label="Brand"
                    name="brand"
                    placeholder="e.g. Fender"
                    value={values.brand}
                    onChange={handleChange}
                    error={errors.brand}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-4">
                  <Input
                    label="Category"
                    name="category"
                    type="select"
                    options={categoryOptions}
                    value={values.category}
                    onChange={handleChange}
                    error={errors.category}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <Input
                    label="Price ($)"
                    name="price"
                    type="number"
                    step="0.01"
                    placeholder="e.g. 799.99"
                    value={values.price}
                    onChange={handleChange}
                    error={errors.price}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <Input
                    label="Stock Level"
                    name="stock"
                    type="number"
                    placeholder="e.g. 10"
                    value={values.stock}
                    onChange={handleChange}
                    error={errors.stock}
                    required
                  />
                </div>
              </div>

              <Input
                label="Image URL"
                name="image"
                placeholder="https://images.unsplash.com/..."
                value={values.image}
                onChange={handleChange}
                error={errors.image}
                required
              />

              <Input
                label="Product Description"
                name="description"
                type="textarea"
                placeholder="Briefly describe the key attributes and tones of this instrument..."
                value={values.description}
                onChange={handleChange}
                error={errors.description}
                rows={4}
                required
              />

              {/* Is Featured Checkbox */}
              <div className="form-check mb-4 p-3 border rounded-3 bg-dark bg-opacity-25 d-inline-flex align-items-center gap-2" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <input
                  type="checkbox"
                  className="form-check-input ms-0 me-2"
                  id="isFeatured"
                  name="isFeatured"
                  checked={values.isFeatured}
                  onChange={handleChange}
                />
                <label className="form-check-label fw-bold text-white cursor-pointer" htmlFor="isFeatured">
                  Feature this instrument on the homepage
                </label>
              </div>

              {/* Technical Specs Rows */}
              <h5 className="fw-bold my-4 border-top pt-4 text-dark">Technical Specifications</h5>
              <div className="d-flex flex-column gap-2 mb-3">
                {specs.map((spec, index) => (
                  <div className="row g-2 align-items-center" key={index}>
                    <div className="col-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Feature Name (e.g. Wood)"
                        value={spec.key}
                        onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Value (e.g. Mahogany)"
                        value={spec.value}
                        onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-2 text-center">
                      <button
                        type="button"
                        onClick={() => handleRemoveSpecRow(index)}
                        className="btn btn-outline-danger border-0 rounded-circle"
                        disabled={specs.length <= 1}
                        style={{ width: '38px', height: '38px' }}
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={handleAddSpecRow}
                className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-2 mb-4 rounded-pill px-3 py-2 fw-semibold"
              >
                <FiPlus /> Add Specification Row
              </button>

              <div className="pt-3 border-top d-flex gap-3 justify-content-end">
                <Link to="/admin/products" className="btn btn-light rounded-pill px-4">
                  Cancel
                </Link>
                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="rounded-pill px-5 py-3"
                >
                  <FiSave size={16} /> Save Instrument
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProduct;
