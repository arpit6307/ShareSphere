import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages Import (Ensure these files exist in src/pages/ folder)
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Explore from './pages/Explore';
import AddTool from './pages/AddTool';
import Dashboard from './pages/Dashboard';
import ToolDetails from './pages/ToolDetails';

// Global Styles Import
import './app.css';
import 'bootstrap/dist/css/bootstrap.min.css';

/**
 * PrivateRoute Component
 * Agar user login nahi hai, toh usey login page par bhej dega.
 * Iska use hum AddTool aur Dashboard pages ko protect karne ke liye karte hain.
 */
const PrivateRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-main-wrapper">
          <Routes>
            {/* --- Public Routes (Sab dekh sakte hain) --- */}
            
            {/* 1. Landing Page */}
            <Route path="/" element={<Home />} />
            
            {/* 2. Login Page */}
            <Route path="/login" element={<Login />} />
            
            {/* 3. Signup Page */}
            <Route path="/signup" element={<Signup />} />
            
            {/* 4. Marketplace/Explore Page */}
            <Route path="/explore" element={<Explore />} />
            
            {/* 5. Tool Detail Page (Dynamic ID based) */}
            <Route path="/tool/:id" element={<ToolDetails />} />

            {/* --- Protected Routes (Sirf Login Users ke liye) --- */}
            
            {/* 6. Add New Tool Page */}
            <Route 
              path="/add-tool" 
              element={
                <PrivateRoute>
                  <AddTool />
                </PrivateRoute>
              } 
            />
            
            {/* 7. User Dashboard */}
            <Route 
              path="/dashboard" 
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />

            {/* --- 404 Redirect --- */}
            {/* Agar user koi galat URL dale, toh usey Home par bhej do */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;