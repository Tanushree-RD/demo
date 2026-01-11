import React, { useState, useRef } from 'react';
import './AddItemModal.css';

const AddItemModal = ({ isOpen, onClose, onSave, isLoading }) => {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [tags, setTags] = useState([]);
    const [image, setImage] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);

    // Tag input state
    const [isAddingTag, setIsAddingTag] = useState(false);
    const [newTagValue, setNewTagValue] = useState('');

    const fileInputRef = useRef(null);

    if (!isOpen) return null;

    // Image Handlers
    const handleImageClick = () => {
        fileInputRef.current.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImage(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    // Tag Handlers
    const startAddTag = () => {
        setIsAddingTag(true);
        setNewTagValue('');
    };

    const cancelAddTag = () => {
        setIsAddingTag(false);
        setNewTagValue('');
    };

    const confirmAddTag = () => {
        if (newTagValue.trim()) {
            // Capitalize first letter for consistency
            const formattedTag = newTagValue.trim().charAt(0).toUpperCase() + newTagValue.trim().slice(1);
            if (!tags.includes(formattedTag)) {
                setTags([...tags, formattedTag]);
            }
            setIsAddingTag(false);
            setNewTagValue('');
        }
    };

    const removeTag = (tagToRemove) => {
        setTags(tags.filter(tag => tag !== tagToRemove));
    };

    const handleTagInputKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            confirmAddTag();
        } else if (e.key === 'Escape') {
            cancelAddTag();
        }
    };

    // Form Submission
    const handleSubmit = () => {
        // Basic Validation
        if (!name.trim()) return;
        if (!price || isNaN(price) || Number(price) <= 0) return;
        if (tags.length === 0) return; // Requirement Check

        const itemData = {
            name: name.trim(),
            price: Number(price),
            tags,
            imageFile: image // Pass the file object, upload logic will be in parent/service
        };

        onSave(itemData);
    };

    // Validation Check for disabling button
    const isValid = name.trim() && price && Number(price) > 0 && tags.length > 0;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>Add New Item</h2>
                </div>

                <div className="modal-body">
                    {/* Left: Image Upload */}
                    <div className="image-upload-section">
                        <label>Item Image (Optional)</label>
                        <div className="image-preview-area" onClick={handleImageClick}>
                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                accept="image/*"
                                className="file-input"
                                disabled={isLoading}
                            />
                            {imagePreview ? (
                                <img src={imagePreview} alt="Preview" className="preview-image" />
                            ) : (
                                <div className="placeholder-text">
                                    <span>📸</span>
                                    <span>Click to upload image</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Right: Details Form */}
                    <div className="form-details-section">
                        <div className="form-group">
                            <label htmlFor="itemName">Item Name</label>
                            <input
                                type="text"
                                id="itemName"
                                placeholder="e.g., Chicken Biryani"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="itemPrice">Price (₹)</label>
                            <input
                                type="number"
                                id="itemPrice"
                                placeholder="0.00"
                                min="0"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                disabled={isLoading}
                            />
                        </div>

                        <div className="form-group">
                            <label>Tags (Min 1 required)</label>
                            <div className="tags-container">
                                {tags.map((tag) => (
                                    <div key={tag} className="tag-chip">
                                        {tag}
                                        <button className="remove-tag-btn" onClick={() => removeTag(tag)}>
                                            ×
                                        </button>
                                    </div>
                                ))}

                                {isAddingTag ? (
                                    <div className="tag-input-container">
                                        <input
                                            autoFocus
                                            type="text"
                                            className="tag-input"
                                            value={newTagValue}
                                            onChange={(e) => setNewTagValue(e.target.value)}
                                            onKeyDown={handleTagInputKeyDown}
                                            placeholder="Tag name"
                                        />
                                        <button className="tag-action-btn confirm" onClick={confirmAddTag} title="Confirm">✔</button>
                                        <button className="tag-action-btn cancel" onClick={cancelAddTag} title="Cancel">✖</button>
                                    </div>
                                ) : (
                                    <button className="add-tag-btn" onClick={startAddTag}>
                                        + Add Tag
                                    </button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-cancel" onClick={onClose} disabled={isLoading}>Cancel</button>
                    <button
                        className="btn-confirm"
                        onClick={handleSubmit}
                        disabled={!isValid || isLoading}
                    >
                        {isLoading ? 'Saving...' : 'Confirm Item'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddItemModal;
