import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/firebase';
import { useNavigate, NavLink, Outlet } from 'react-router-dom';

const Dashboard = () => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            navigate('/');
        } catch (error) {
            console.error('Error logging out:', error);
        }
    };

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Staff Dashboard</h1>
                <nav className="dashboard-nav">
                    <NavLink to="/dashboard/menu" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Menu
                    </NavLink>
                    <NavLink to="/dashboard/orders" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                        Orders
                    </NavLink>
                    <button onClick={handleLogout} className="logout-btn">
                        Logout
                    </button>
                </nav>
            </header>

            <main className="dashboard-content">
                <Outlet />
            </main>
        </div>
    );
};

export default Dashboard;
