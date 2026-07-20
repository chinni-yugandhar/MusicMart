import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import Input from '../../components/Input/Input';
import Button from '../../components/Button/Button';
import { FiSave, FiSettings } from 'react-icons/fi';

const SettingsAdmin = () => {
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);

  const [storeName, setStoreName] = useState('MusicMart');
  const [email, setEmail] = useState('support@musicmart.com');
  const [currency, setCurrency] = useState('USD ($)');
  const [shippingLimit, setShippingLimit] = useState(500);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast('Store configurations saved successfully!', 'success');
    }, 1200);
  };

  const currencyOptions = [
    { value: 'USD', label: 'USD ($)' },
    { value: 'EUR', label: 'EUR (€)' },
    { value: 'GBP', label: 'GBP (£)' }
  ];

  return (
    <div className="fade-in">
      <div className="mb-4">
        <h2 className="fw-extrabold text-gradient mb-0" style={{ fontFamily: 'var(--font-heading)' }}>
          Store Settings
        </h2>
        <span className="text-muted fw-semibold">Configure payment thresholds and basic metadata</span>
      </div>

      <div className="row justify-content-center">
        <div className="col-xl-8">
          <div className="card border-0 card-premium p-4">
            <div className="d-flex align-items-center gap-2 mb-4 pb-2 border-bottom border-secondary border-opacity-25">
              <FiSettings size={20} className="text-warning" />
              <h5 className="fw-bold mb-0 text-white">Global Configurations</h5>
            </div>

            <form onSubmit={handleSaveSettings}>
              <div className="row">
                <div className="col-md-6">
                  <Input
                    label="Store Display Name"
                    name="storeName"
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <Input
                    label="Support Contacts Email"
                    name="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <Input
                    label="Store Base Currency"
                    name="currency"
                    type="select"
                    options={currencyOptions}
                    value={currency}
                    onChange={(e) => setCurrency(e.target.value)}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <Input
                    label="Free Shipping Limit ($)"
                    name="shippingLimit"
                    type="number"
                    value={shippingLimit}
                    onChange={(e) => setShippingLimit(Number(e.target.value))}
                    required
                  />
                </div>
              </div>

              <div className="form-check mb-4 p-3 border rounded-3 bg-dark bg-opacity-25 d-inline-flex align-items-center gap-2" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
                <input
                  type="checkbox"
                  className="form-check-input ms-0 me-2"
                  id="maintenance"
                  checked={maintenanceMode}
                  onChange={(e) => setMaintenanceMode(e.target.checked)}
                />
                <label className="form-check-label fw-bold text-white cursor-pointer" htmlFor="maintenance">
                  Enable Maintenance Mode (Restricts store checkout)
                </label>
              </div>

              <div className="pt-3 border-top border-secondary border-opacity-25 text-end">
                <Button
                  type="submit"
                  variant="primary"
                  loading={loading}
                  className="rounded-pill px-5 py-3"
                >
                  <FiSave size={16} /> Save Settings
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsAdmin;
