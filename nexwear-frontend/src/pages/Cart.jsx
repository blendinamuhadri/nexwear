import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
    const { cart, removeFromCart, updateQuantity } = useCart();
    const navigate = useNavigate();

    if (cart.items.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 1.5rem' }}>
                <div className="empty-state">
                    <h3>Shporta është bosh</h3>
                    <p>Shto produkte për të filluar blerjen</p>
                    <Link to="/shop" className="btn btn-primary">Shko te Dyqani</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--primary)' }}>
                Shporta ime
            </h1>

            <div className="cart-layout">
                {/* Items */}
                <div className="cart-items">
                    {cart.items.map(item => (
                        <div key={item.product.id} className="cart-item">
                            <img src={item.product.image} alt={item.product.name} />
                            <div className="cart-item-info">
                                <p className="cart-item-category">{item.product.category?.name}</p>
                                <h3 className="cart-item-name">{item.product.name}</h3>
                                <p className="cart-item-price">€{item.product.price}</p>
                            </div>
                            <div className="cart-item-actions">
                                <div className="quantity-selector">
                                    <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                        disabled={item.quantity <= 1}>−</button>
                                    <span>{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                        disabled={item.quantity >= item.product.stock}>+</button>
                                </div>
                                <p className="cart-item-subtotal">€{(item.product.price * item.quantity).toFixed(2)}</p>
                                <button className="cart-item-remove" onClick={() => removeFromCart(item.product.id)}>✕</button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="cart-summary">
                    <h3>Përmbledhja</h3>
                    <div className="summary-row">
                        <span>Nëntotali</span>
                        <span>€{cart.total}</span>
                    </div>
                    <div className="summary-row">
                        <span>Dorëzimi</span>
                        <span style={{ color: 'var(--success)' }}>
                            {cart.total >= 50 ? 'Falas' : '€3.99'}
                        </span>
                    </div>
                    <div className="summary-row total">
                        <span>Totali</span>
                        <span>€{cart.total >= 50 ? cart.total : (parseFloat(cart.total) + 3.99).toFixed(2)}</span>
                    </div>
                    {cart.total < 50 && (
                        <p style={{ fontSize: '0.85rem', color: 'var(--text2)', margin: '0.5rem 0 1rem' }}>
                            Shto €{(50 - cart.total).toFixed(2)} më shumë për dorëzim falas!
                        </p>
                    )}
                    <button className="btn btn-primary" style={{ width: '100%' }}
                        onClick={() => navigate('/checkout')}>
                        Vazhdo me Checkout →
                    </button>
                    <Link to="/shop" className="btn btn-outline"
                        style={{ width: '100%', marginTop: '0.75rem', display: 'block', textAlign: 'center' }}>
                        ← Vazhdo Blerjen
                    </Link>
                </div>
            </div>
        </div>
    );
}