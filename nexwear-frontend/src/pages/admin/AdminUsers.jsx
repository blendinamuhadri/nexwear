import { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function AdminUsers() {
    const [users, setUsers]     = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/admin/users')
            .then(res => setUsers(res.data.data))
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="admin-page">
            <h1 className="admin-title">Përdoruesit</h1>
            <div className="admin-card">
                {loading ? <div className="loading"><div className="spinner"></div></div> : (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Emri</th>
                                <th>Email</th>
                                <th>Porosi</th>
                                <th>Roli</th>
                                <th>Regjistruar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td style={{ fontWeight: 600 }}>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td style={{ textAlign: 'center' }}>{user.orders_count}</td>
                                    <td>
                                        <span style={{
                                            background: user.is_admin ? '#d4edda' : '#e2e3e5',
                                            color: user.is_admin ? '#155724' : '#383d41',
                                            padding: '0.2rem 0.6rem',
                                            borderRadius: 20,
                                            fontSize: '0.8rem',
                                            fontWeight: 700,
                                        }}>
                                            {user.is_admin ? 'Admin' : 'User'}
                                        </span>
                                    </td>
                                    <td>{new Date(user.created_at).toLocaleDateString('sq-AL')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}