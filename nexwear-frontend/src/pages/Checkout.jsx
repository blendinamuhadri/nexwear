import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../api/axios';

export default function Checkout() {
    const { cart, fetchCart } = useCart();
    const navigate            = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError]   = useState('');
    const [form, setForm]     = useState({
        address: '', city: '', phone: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await api.post('/orders', form);
            await fetchCart();
            navigate(`/orders`);
        } catch (err) {
            setError(err.response?.data?.message || 'Ndodhi një gabim. Provo përsëri.');
        } finally {
            setLoading(false);
        }
    };

    if (cart.items.length === 0) {
        return (
            <div className="container" style={{ padding: '4rem 1.5rem' }}>
                <div className="empty-state">
                    <h3>Shporta është bosh</h3>
                    <Link to="/shop" className="btn btn-primary">Shko te Dyqani</Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--primary)' }}>
                Checkout
            </h1>

            <div className="checkout-layout">
                {/* Forma */}
                <div className="checkout-form">
                    <h3>Adresa e dorëzimit</h3>
                    {error && <div className="alert alert-error">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Adresa</label>
                            <input
                                type="text"
                                placeholder="Rruga dhe numri"
                                value={form.address}
                                onChange={e => setForm({...form, address: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Qyteti</label>
                            <input
                                type="text"
                                placeholder="p.sh. Prishtinë"
                                value={form.city}
                                onChange={e => setForm({...form, city: e.target.value})}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Telefoni</label>
                            <input
                                type="tel"
                                placeholder="044 000 000"
                                value={form.phone}
                                onChange={e => setForm({...form, phone: e.target.value})}
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', marginTop: '1rem' }}
                            disabled={loading}
                        >
                            {loading ? 'Duke dërguar...' : 'Konfirmo Porosinë'}
                        </button>
                    </form>
                </div>

                {/* Përmbledhja */}
                <div className="cart-summary">
                    <h3>Përmbledhja e porosisë</h3>
                    {cart.items.map(item => (
                        <div key={item.product.id} className="summary-item">
                            <img src={item.product.image} alt={item.product.name} />
                            <div style={{ flex: 1 }}>
                                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{item.product.name}</p>
                                <p style={{ color: 'var(--text2)', fontSize: '0.85rem' }}>Sasia: {item.quantity}</p>
                            </div>
                            <span style={{ fontWeight: 700, color: 'var(--accent)' }}>
                                €{(item.product.price * item.quantity).toFixed(2)}
                            </span>
                        </div>
                    ))}
                    <div className="summary-row" style={{ marginTop: '1rem' }}>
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
                </div>
            </div>
        </div>
    );
}