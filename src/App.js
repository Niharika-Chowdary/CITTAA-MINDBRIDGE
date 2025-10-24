import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Requirements from './pages/Requirements';
import Psychologists from './pages/Psychologists';
import Appointments from './pages/Appointments';
import Profile from './pages/Profile';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/App.css';

function ProtectedRoute({ children }) {
    const { user } = useAuth();
    return user ? children : <Navigate to="/login" />;
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App">
                    <Navbar />
                    <div className="container-fluid">
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/register" element={<Register />} />
                            <Route path="/" element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            } />
                            <Route path="/requirements" element={
                                <ProtectedRoute>
                                    <Requirements />
                                </ProtectedRoute>
                            } />
                            <Route path="/psychologists" element={
                                <ProtectedRoute>
                                    <Psychologists />
                                </ProtectedRoute>
                            } />
                            <Route path="/appointments" element={
                                <ProtectedRoute>
                                    <Appointments />
                                </ProtectedRoute>
                            } />
                            <Route path="/profile" element={
                                <ProtectedRoute>
                                    <Profile />
                                </ProtectedRoute>
                            } />
                        </Routes>
                    </div>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;