import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    // 1. Initial State: Direct localStorage se check karo taake flicker na ho
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user');
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 2. Hydration: State aur LocalStorage ko sync karo
        const savedUser = localStorage.getItem('user');
        const savedToken = localStorage.getItem('token');
        
        if (savedUser && savedToken) {
            setUser(JSON.parse(savedUser));
            setToken(savedToken);
        } else {
            // Agar kuch nahi milta to saaf kardo
            setUser(null);
            setToken(null);
        }
        setLoading(false); 
    }, []);

    const login = (userData, userToken) => {
        localStorage.setItem('token', userToken);
        localStorage.setItem('user', JSON.stringify(userData));
        setToken(userToken);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('foodDashCart'); // Logout par cart bhi clear karni chahiye
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, setToken, setUser, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};