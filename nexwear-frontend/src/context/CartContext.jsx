import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cart, setCart]       = useState({ items: [], total: 0, count: 0 });
    const [loading, setLoading] = useState(false);
    const { user }              = useAuth();

    const fetchCart = useCallback(async () => {
        try {
            const response = await api.get('/cart');
            setCart(response.data);
        } catch (e) {}
    }, []);

    useEffect(() => {
        if (user) fetchCart();
        else setCart({ items: [], total: 0, count: 0 });
    }, [user, fetchCart]);

    const addToCart = async (productId, quantity = 1) => {
        setLoading(true);
        try {
            await api.post('/cart/add', { product_id: productId, quantity });
            await fetchCart();
            return true;
        } catch (e) {
            return false;
        } finally {
            setLoading(false);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            await api.delete(`/cart/${productId}`);
            await fetchCart();
        } catch (e) {}
    };

    const updateQuantity = async (productId, quantity) => {
        try {
            await api.put(`/cart/${productId}`, { quantity });
            await fetchCart();
        } catch (e) {}
    };

    const clearCart = async () => {
        try {
            await api.delete('/cart');
            setCart({ items: [], total: 0, count: 0 });
        } catch (e) {}
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, loading, fetchCart }}>
            {children}
        </CartContext.Provider>
    );
}

export const useCart = () => useContext(CartContext);