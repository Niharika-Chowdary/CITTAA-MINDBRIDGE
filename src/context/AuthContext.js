import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const role = localStorage.getItem('role');
        const userId = localStorage.getItem('userId');
        const userProfile = localStorage.getItem('userProfile');
        
        if (token && role && userId) {
            setUser({ 
                token, 
                role, 
                userId,
             //   profile: userProfile ? JSON.parse(userProfile) : null
            });
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await axios.post('http://localhost:8080/api/auth/login', {
                email, password
            });
            
            const { token, role, userId, profile } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            localStorage.setItem('userId', userId);
            localStorage.setItem('userProfile', JSON.stringify(profile));
            
            setUser({ token, role, userId, profile });
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || 'Login failed' 
            };
        }
    };

    const registerSchool = async (schoolData) => {
        try {
            const response = await axios.post('http://localhost:8080/api/auth/register/school', schoolData);
            
            const { token, role } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            
            setUser({ token, role });
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || 'Registration failed' 
            };
        }
    };

    const registerPsychologist = async (psychologistData) => {
        try {
            const response = await axios.post('http://localhost:8080/api/auth/register/psychologist', psychologistData);
            
            const { token, role } = response.data;
            localStorage.setItem('token', token);
            localStorage.setItem('role', role);
            
            setUser({ token, role });
            return { success: true };
        } catch (error) {
            return { 
                success: false, 
                error: error.response?.data?.error || 'Registration failed' 
            };
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('userId');
        localStorage.removeItem('userProfile');
        setUser(null);
    };

    const value = {
        user,
        login,
        registerSchool,
        registerPsychologist,
        logout
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
