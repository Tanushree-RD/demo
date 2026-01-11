import React, { useState } from 'react';
import './Menu.css';
import AddItemModal from './AddItemModal';
import { createItem } from '../services/menuService'; // We'll assume this exists or use the mock for now

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isSaving, setIsSaving] = useState(false);

    const handleAddItem = () => {
        setIsAddModalOpen(true);
    };

    const handleSaveItem = async (itemData) => {
        if (isSaving) return; // Prevent double click
        setIsSaving(true);
        console.log("Saving item:", itemData);
        try {
            await createItem(itemData);
            setIsAddModalOpen(false);
            console.log("Item Added Successfully!");
        } catch (error) {
            console.error("Error saving item:", error);
            alert("Failed to save item.");
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="menu-page">
            <div className="content-page">
                <h2>Menu Management</h2>

                {menuItems.length === 0 ? (
                    <div className="empty-state">
                        <h3>No Items Yet</h3>
                        <p>Your menu is currently empty. Add some delicious items!</p>
                    </div>
                ) : (
                    <div>
                        {/* List items here */}
                        <p>Items listed here...</p>
                    </div>
                )}
            </div>

            <div className="add-item-fab-container">
                <button className="add-item-fab" onClick={handleAddItem}>
                    <span>+</span> Add Item
                </button>
            </div>

            <AddItemModal
                isOpen={isAddModalOpen}
                onClose={() => !isSaving && setIsAddModalOpen(false)}
                onSave={handleSaveItem}
                isLoading={isSaving}
            />
        </div>
    );
};

export default Menu;
