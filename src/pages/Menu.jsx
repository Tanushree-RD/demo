import React, { useState } from 'react';
import './Menu.css';

const Menu = () => {
    const [menuItems, setMenuItems] = useState([]);

    const handleAddItem = () => {
        // TODO: Open modal to add item
        console.log("Add Item clicked");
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
        </div>
    );
};

export default Menu;
