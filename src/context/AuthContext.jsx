import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved session
        const savedUser = localStorage.getItem('user');
        if (savedUser) {
            setUser(JSON.parse(savedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // MOCK LOGIN LOGIC - Will be replaced by Backend API
        // For now, accept any email/password
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (email && password) {
                    const userData = {
                        id: 'usr_' + Math.random().toString(36).substr(2, 9),
                        name: email.split('@')[0],
                        email: email,
                        avatar: `https://ui-avatars.com/api/?name=${email.split('@')[0]}&background=random`
                    };
                    setUser(userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                    resolve(userData);
                } else {
                    reject(new Error('Invalid credentials'));
                }
            }, 800); // Simulate network delay
        });
    };

    const signup = async (name, email, password) => {
        // MOCK SIGNUP LOGIC - Will be replaced by Backend API
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (name && email && password) {
                    const userData = {
                        id: 'usr_' + Math.random().toString(36).substr(2, 9),
                        name: name,
                        email: email,
                        avatar: `https://ui-avatars.com/api/?name=${name}&background=random`
                    };
                    setUser(userData);
                    localStorage.setItem('user', JSON.stringify(userData));
                    resolve(userData);
                } else {
                    reject(new Error('Please fill all fields'));
                }
            }, 800);
        });
    };

    const updateProfile = async (updatedData) => {
        // MOCK UPDATE LOGIC - Will be replaced by Backend API
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (user) {
                    const newUser = { ...user, ...updatedData };
                    setUser(newUser);
                    localStorage.setItem('user', JSON.stringify(newUser));
                    resolve(newUser);
                } else {
                    reject(new Error('No user logged in'));
                }
            }, 600);
        });
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        // Optional: Clear other local storage to avoid data mixing
        // localStorage.removeItem('wishlist'); 
        // localStorage.removeItem('cart');
    };

    const value = {
        user,
        login,
        signup,
        login,
        signup,
        logout,
        updateProfile,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
