import { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function Dashboard() {
    const [stats, setStats]   = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/dashboard')
            .then(res => setStats(res.data))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="loading"><div className="spinner"></div></div>;

    return (
        <div className="admin-page">
            <h1 className="admin-title">Dashboard</h1>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-info">
                        <h3>{stats?.total_users}</h3>
                        <p>Përdorues</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">📦</div>
                    <div className="stat-info">
                        <h3>{stats?.total_products}</h3>
                        <p>Produkte</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">🛒</div>
                    <div className="stat-info">
                        <h3>{stats?.total_orders}</h3>
                        <p>Porosi</p>
                    </div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-info">
                        <h3>€{parseFloat(stats?.total_revenue || 0).toFixed(2)}</h3>
                        <p>Të ardhura</p>
                    </div>
                </div>
            </div>

            <div className="admin-grid">
                <div className="admin-card">
                    <h3>Porositë e fundit</h3>
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Klienti</th>
                                <th>Totali</th>
                                <th>Statusi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stats?.recent_orders?.map(order => (
                                <tr key={order.id}>
                                    <td>#{order.id}</td>
                                    <td>{order.user?.name}</td>
                                    <td>€{order.total}</td>
                                    <td>
                                        <span className={`status-badge status-${order.status}`}>
                                            {order.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="admin-card">
                    <h3>⚠️ Stoku i ulët</h3>
                    {stats?.low_stock?.length === 0 ? (
                        <p style={{ color: 'var(--text2)' }}>Të gjitha produktet kanë stok të mjaftueshëm.</p>
                    ) : (
                        <table className="admin-table">
                            <thead>
                                <tr><th>Produkti</th><th>Stoku</th></tr>
                            </thead>
                            <tbody>
                                {stats?.low_stock?.map(p => (
                                    <tr key={p.id}>
                                        <td>{p.name}</td>
                                        <td style={{ color: 'var(--danger)', fontWeight: 700 }}>{p.stock}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}