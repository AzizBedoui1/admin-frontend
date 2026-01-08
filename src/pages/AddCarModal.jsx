import React, { useState, useEffect } from 'react';
import { X, Upload } from 'lucide-react';
import API from '../api/axios';

const AddCarModal = ({ isOpen, onClose, onCarAdded }) => {
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    plate: '',
    pricePerday: '',
    category: '', 
    description: '',
    available: true
  });
  
  const [categories, setCategories] = useState([]); // List from DB
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  // 1. Fetch categories when modal opens
  useEffect(() => {
    if (isOpen) {
      const fetchCategories = async () => {
        try {
          const { data } = await API.get('/category');
          setCategories(data);
          // Auto-select first category if available
          if (data.length > 0) {
            setFormData(prev => ({ ...prev, category: data[0]._id }));
          }
        } catch (err) {
          console.error("Error fetching categories", err);
        }
      };
      fetchCategories();
    }
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    // Append all fields to FormData
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (image) data.append('imageUrl', image);

    try {
      await API.post('/cars', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      onCarAdded(); 
      onClose();    
    } catch (err) {
      alert("Error adding car. Please check all fields.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content admin-modal" onClick={(e) => e.stopPropagation()}>
        <header className="modal-header">
          <h2>Add New Vehicle</h2>
          <button className="close-btn" onClick={onClose}><X size={20}/></button>
        </header>

        <form onSubmit={handleSubmit} className="add-car-form">
          <div className="form-grid">
            <div className="form-group">
              <label>Brand</label>
              <input name="brand" placeholder="e.g. BMW" onChange={handleChange} required />
            </div>
            
            {/* NEW CATEGORY SELECT FIELD */}
            <div className="form-group">
              <label>Category</label>
              <select name="category" value={formData.category} onChange={handleChange} required>
                <option value="" disabled>Select a category</option>
                {categories.map(cat => (
                  <option key={cat._id} value={cat._id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Plate Number</label>
              <input name="plate" placeholder="e.g. 123 TN 4567" onChange={handleChange} required />
            </div>
            
            <div className="form-group">
              <label>Daily Price (DT)</label>
              <input name="pricePerday" type="number" placeholder="90" onChange={handleChange} required />
            </div>

          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea name="description" rows="2" onChange={handleChange}></textarea>
          </div>

          <div className="form-group image-upload">
            <label>Vehicle Image</label>
            <div className="upload-wrapper">
              <Upload size={20} />
              <input type="file" accept="image/*" onChange={handleImageChange} required />
              <span>{image ? image.name : "Click to upload car photo"}</span>
            </div>
          </div>

          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Processing..." : "Register Vehicle"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddCarModal;