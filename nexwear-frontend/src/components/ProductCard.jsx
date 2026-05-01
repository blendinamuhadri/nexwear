import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { showToast } from './Toast';

export default function ProductCard({ product }) {
    const { addToCart, loading } = useCart();
    const { user }               = useAuth();
    const navigate               = useNavigate();

    const handleAddToCart = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { navigate('/login'); return; }
    const success = await addToCart(product.id, 1);
    if (success) {
        showToast(`${product.name} u shtua në shportë!`);
    } else {
        showToast('Ndodhi një gabim!', 'error');
    }
};

    return (
        <Link to={`/product/${product.id}`} className="product-card">
            <div className="product-card-img">
                <img src={product.image} alt={product.name} loading="lazy" />
            </div>
            <div className="product-card-body">
                <p className="product-card-category">{product.category?.name}</p>
                <h3 className="product-card-name">{product.name}</h3>
                <p className="product-card-price">€{product.price}</p>
            </div>
            <div className="product-card-footer">
                <span className={`stock-badge ${product.stock > 0 ? 'stock-in' : 'stock-out'}`}>
                    {product.stock > 0 ? `${product.stock} në stok` : 'Pa stok'}
                </span>
                <button
                    className="btn btn-primary"
                    style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                    onClick={handleAddToCart}
                    disabled={loading || product.stock === 0}
                >
                    + Shporta
                </button>
            </div>
        </Link>
    );
}