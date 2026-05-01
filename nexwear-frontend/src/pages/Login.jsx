import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const [form, setForm]     = useState({ email: '', password: '' });
    const [error, setError]   = useState('');
    const [loading, setLoading] = useState(false);
    const { login }           = useAuth();
    const navigate            = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(form.email, form.password);
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.message || 'Email ose fjalëkalimi është i gabuar.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ background: 'var(--gray)', minHeight: '100vh', padding: '2rem 0' }}>
            <div className="form-container">
                <h2 className="form-title">Mirë se vjen!</h2>
                <p className="form-subtitle">Hyr në llogarinë tënde NexWear</p>

                {error && <div className="alert alert-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="email@example.com"
                            value={form.email}
                            onChange={e => setForm({...form, email: e.target.value})}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Fjalëkalimi</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            value={form.password}
                            onChange={e => setForm({...form, password: e.target.value})}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                        disabled={loading}
                    >
                        {loading ? 'Duke hyrë...' : 'Hyr'}
                    </button>
                </form>

                <p className="form-link">
                    Nuk ke llogari? <Link to="/register">Regjistrohu këtu</Link>
                </p>
            </div>
        </div>
    );
}