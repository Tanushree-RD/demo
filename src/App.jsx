import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Menu from './pages/Menu';
import Orders from './pages/Orders';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';
import './Login.css';
import './Dashboard.css';

function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={
              <div className="welcome-card">
                <h2>Welcome, Canteen Staff!</h2>
                <p>This is where you will manage orders and menu items. Select a tab to get started.</p>
              </div>
            } />
            <Route path="menu" element={<Menu />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
