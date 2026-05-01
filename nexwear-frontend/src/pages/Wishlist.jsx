import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { showToast } from '../components/Toast';
import { useCart } from '../context/CartContext';

export default function Wishlist() {
    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading]   = useState(true);
    const { addToCart }           = useCart();

    useEffect(() => {
        api.get('/wishlist')
            .then(res => setWishlist(res.data))
            .finally(() => setLoading(false));
    }, []);

    const removeFromWishlist = async (productId) => {
        await api.post(`/wishlist/${productId}`);
        setWishlist(prev => prev.filter(w => w.product_id !== productId));
        showToast('U hoq nga wishlist.');
    };

    const handleAddToCart = async (product) => {
        const success = await addToCart(product.id, 1);
        if (success) showToast(`${product.name} u shtua në shportë!`);
    };

    if (loading) return <div className="loading"><div className="spinner"></div></div>;

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--primary)' }}>
                ❤️ Wishlist ime
            </h1>

            {wishlist.length === 0 ? (
                <div className="empty-state">
                    <h3>Wishlist-i është bosh</h3>
                    <p>Shto produkte që ju pëlqejnë!</p>
                    <Link to="/shop" className="btn btn-primary">Shko te Dyqani</Link>
                </div>
            ) : (
                <div className="products-grid">
                    {wishlist.map(item => (
                        <div key={item.id} className="product-card">
                            <Link to={`/product/${item.product?.id}`}>
                                <div className="product-card-img">
                                    <img src={item.product?.image} alt={item.product?.name} loading="lazy" />
                                </div>
                                <div className="product-card-body">
                                    <p className="product-card-category">{item.product?.category?.name}</p>
                                    <h3 className="product-card-name">{item.product?.name}</h3>
                                    <p className="product-card-price">€{item.product?.price}</p>
                                </div>
                            </Link>
                            <div className="product-card-footer">
                                <button
                                    className="btn btn-primary"
                                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                                    onClick={() => handleAddToCart(item.product)}
                                >
                                    + Shporta
                                </button>
                                <button
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--danger)', fontSize: '1.2rem' }}
                                    onClick={() => removeFromWishlist(item.product_id)}
                                >
                                    ❤️
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}