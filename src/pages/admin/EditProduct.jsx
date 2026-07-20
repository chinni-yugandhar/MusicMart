import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useProduct } from '../../context/ProductContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import Loader from '../../components/Loader/Loader';
import { FiSave, FiChevronLeft, FiPlus, FiTrash2 } from 'react-icons/fi';

const EditProduct = () => {
  const { id } = useParams();
  const { products, categories, editProduct, loading: productLoading } = useProduct();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);
  
  // Form fields states
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [specs, setSpecs] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (products.length > 0) {
      const found = products.find(p => String(p.id) === String(id));
      if (found) {
        setProduct(found);
        setName(found.name);
        setBrand(found.brand);
        setCategory(found.category);
        setPrice(found.price);
        setStock(found.stock);
        setImage(found.image);
        setDescription(found.description);
        setIsFeatured(found.isFeatured || false);
        
        // Map specs object to array
        const mappedSpecs = Object.entries(found.specs || {}).map(([key, value]) => ({
          key,
          value
        }));
        setSpecs(mappedSpecs.length > 0 ? mappedSpecs : [{ key: '', value: '' }]);
      }
    }
  }, [id, products]);

  if (productLoading || (!product && products.length > 0)) return <Loader />;

  const handleAddSpecRow = () => {
    setSpecs([...specs, { key: '', value: '' }]);
  };

  const handleRemoveSpecRow = (index) => {
    setSpecs(specs.filter((_, idx) => idx !== index));
  };

  const handleSpecChange = (index, field, val) => {
    setSpecs(specs.map((s, idx) => idx === index ? { ...s, [field]: val } : s));
  };

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Product name is required';
    if (!brand.trim()) errs.brand = 'Brand is required';
    if (!category) errs.category = 'Category is required';
    if (!price || isNaN(price) || Number(price) <= 0) errs.price = 'Valid price greater than 0 is required';
    if (stock === '' || isNaN(stock) || Number(stock) < 0) errs.stock = 'Valid stock is required';
    if (!image.trim()) errs.image = 'Image URL is required';
    if (!description.trim()) errs.description = 'Description is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    // Format specs
    const formattedSpecs = {};
    specs.forEach(s => {
      if (s.key.trim() && s.value.trim()) {
        formattedSpecs[s.key.trim()] = s.value.trim();
      }
    });

    const updatedData = {
      name,
      brand,
      category,
      price: parseFloat(price),
      stock: parseInt(stock),
      image,
      description,
      isFeatured,
      specs: formattedSpecs
    };

    try {
      await editProduct(product.id, updatedData);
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
      <div className="d-flex align-items-center gap-3 mb-4">
        <Link to="/admin/products" className="btn btn-light rounded-circle p-2 d-flex align-items-center justify-content-center border shadow-sm">
          <FiChevronLeft size={20} />
        </Link>
        <div>
          <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
            Edit Instrument
          </h2>
          <span className="text-muted fw-semibold">Modify instrument details and stock</span>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-xl-9">
          <div className="card border-0 card-premium p-4">
            <form onSubmit={handleFormSubmit}>
              <div className="row">
                <div className="col-md-6">
                  <Input
                    label="Instrument Name"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    error={errors.name}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <Input
                    label="Brand"
                    name="brand"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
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
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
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
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    error={errors.price}
                    required
                  />
                </div>
                <div className="col-md-4">
                  <Input
                    label="Stock Level"
                    name="stock"
                    type="number"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    error={errors.stock}
                    required
                  />
                </div>
              </div>

              <Input
                label="Image URL"
                name="image"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                error={errors.image}
                required
              />

              <Input
                label="Product Description"
                name="description"
                type="textarea"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                error={errors.description}
                rows={4}
                required
              />

              {/* Is Featured Checkbox */}
              <div className="form-check mb-4 p-3 border rounded-3 bg-dark bg-opacity-25 d-inline-flex align-items-center gap-2" style={{ borderColor: 'rgba(255, 255, 255, 0.08)' }}>
                <input
                  type="checkbox"
                  className="form-check-input ms-0 me-2"
                  id="isFeatured"
                  name="isFeatured"
                  checked={isFeatured}
                  onChange={(e) => setIsFeatured(e.target.checked)}
                />
                <label className="form-check-label fw-bold text-white cursor-pointer" htmlFor="isFeatured">
                  Feature this instrument on the homepage
                </label>
              </div>

              {/* Specs Dynamic */}
              <h5 className="fw-bold my-4 border-top pt-4 text-dark">Technical Specifications</h5>
              <div className="d-flex flex-column gap-2 mb-3">
                {specs.map((spec, index) => (
                  <div className="row g-2 align-items-center" key={index}>
                    <div className="col-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Feature (e.g. Color)"
                        value={spec.key}
                        onChange={(e) => handleSpecChange(index, 'key', e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-5">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Value (e.g. Sunburst)"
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
                  <FiSave size={16} /> Save Changes
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProduct;
