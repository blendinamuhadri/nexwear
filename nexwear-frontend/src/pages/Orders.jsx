import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Orders() {
    const [orders, setOrders]   = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/orders')
            .then(res => setOrders(res.data.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const statusColors = {
        pending:    { bg: '#fff3cd', color: '#856404', label: 'Në pritje' },
        processing: { bg: '#cce5ff', color: '#004085', label: 'Duke u procesuar' },
        completed:  { bg: '#d4edda', color: '#155724', label: 'Kompletuar' },
        cancelled:  { bg: '#f8d7da', color: '#721c24', label: 'Anuluar' },
    };

    if (loading) return <div className="loading"><div className="spinner"></div></div>;

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '2rem', color: 'var(--primary)' }}>
                Porositë e mia
            </h1>

            {orders.length === 0 ? (
                <div className="empty-state">
                    <h3>Nuk ke asnjë porosi ende</h3>
                    <p>Fillo blerjen tënde të parë!</p>
                    <Link to="/shop" className="btn btn-primary">Shko te Dyqani</Link>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {orders.map(order => {
                        const status = statusColors[order.status] || statusColors.pending;
                        return (
                            <div key={order.id} className="order-card">
                                <div className="order-header">
                                    <div>
                                        <h3>Porosia #{order.id}</h3>
                                        <p>{new Date(order.created_at).toLocaleDateString('sq-AL', {
                                            year: 'numeric', month: 'long', day: 'numeric'
                                        })}</p>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <span className="status-badge" style={{
                                            background: status.bg,
                                            color: status.color
                                        }}>
                                            {status.label}
                                        </span>
                                        <p className="order-total">€{order.total}</p>
                                    </div>
                                </div>

                                <div className="order-items">
                                    {order.items?.map(item => (
                                        <div key={item.id} className="order-item">
                                            <img src={item.product?.image} alt={item.product?.name} />
                                            <div>
                                                <p style={{ fontWeight: 600 }}>{item.product?.name}</p>
                                                <p style={{ color: 'var(--text2)', fontSize: '0.85rem' }}>
                                                    Sasia: {item.quantity} × €{item.price}
                                                </p>
                                            </div>
                                            <span style={{ fontWeight: 700, color: 'var(--accent)' }}>
                                                €{(item.quantity * item.price).toFixed(2)}
                                            </span>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-footer">
                                    <div style={{ fontSize: '0.9rem', color: 'var(--text2)' }}>
                                        <span>📍 {order.address}, {order.city}</span>
                                        <span style={{ marginLeft: '1rem' }}>📞 {order.phone}</span>
                                    </div>
                                    <p style={{ fontWeight: 800, fontSize: '1.1rem' }}>
                                        Totali: <span style={{ color: 'var(--accent)' }}>€{order.total}</span>
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}