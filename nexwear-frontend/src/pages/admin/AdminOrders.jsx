import { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function AdminOrders() {
    const [orders, setOrders]   = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/orders')
            .then(res => setOrders(res.data.data))
            .finally(() => setLoading(false));
    }, []);

    const updateStatus = async (id, status) => {
        await api.patch(`/admin/orders/${id}/status`, { status });
        setOrders(orders.map(o => o.id === id ? { ...o, status } : o));
    };

    const statusColors = {
        pending:    '#fff3cd',
        processing: '#cce5ff',
        completed:  '#d4edda',
        cancelled:  '#f8d7da',
    };

    return (
        <div className="admin-page">
            <h1 className="admin-title">Porositë</h1>
            <div className="admin-card">
                {loading ? <div className="loading"><div className="spinner"></div></div> : (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Klienti</th>
                                <th>Qyteti</th>
                                <th>Totali</th>
                                <th>Data</th>
                                <th>Statusi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.map(order => (
                                <tr key={order.id}>
                                    <td style={{ fontWeight: 700 }}>#{order.id}</td>
                                    <td>{order.user?.name}</td>
                                    <td>{order.city}</td>
                                    <td style={{ color: 'var(--accent)', fontWeight: 700 }}>€{order.total}</td>
                                    <td>{new Date(order.created_at).toLocaleDateString('sq-AL')}</td>
                                    <td>
                                        <select
                                            value={order.status}
                                            onChange={e => updateStatus(order.id, e.target.value)}
                                            style={{
                                                background: statusColors[order.status],
                                                border: 'none',
                                                borderRadius: 6,
                                                padding: '0.3rem 0.5rem',
                                                fontWeight: 600,
                                                cursor: 'pointer',
                                            }}
                                        >
                                            <option value="pending">Në pritje</option>
                                            <option value="processing">Duke u procesuar</option>
                                            <option value="completed">Kompletuar</option>
                                            <option value="cancelled">Anuluar</option>
                                        </select>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}