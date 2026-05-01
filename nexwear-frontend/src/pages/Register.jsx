import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
    const [form, setForm]       = useState({ name: '', email: '', password: '', password_confirmation: '' });
    const [errors, setErrors]   = useState({});
    const [loading, setLoading] = useState(false);
    const { register }          = useAuth();
    const navigate              = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});
        setLoading(true);
        try {
            await register(form.name, form.email, form.password, form.password_confirmation);
            navigate('/');
        } catch (err) {
            if (err.response?.data?.errors) {
                setErrors(err.response.data.errors);
            } else {
                setErrors({ general: err.response?.data?.message || 'Ndodhi një gabim.' });
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ background: 'var(--gray)', minHeight: '100vh', padding: '2rem 0' }}>
            <div className="form-container">
                <h2 className="form-title">Krijo llogari</h2>
                <p className="form-subtitle">Bashkohu me familjen NexWear</p>

                {errors.general && <div className="alert alert-error">{errors.general}</div>}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Emri i plotë</label>
                        <input
                            type="text"
                            placeholder="Emri Mbiemri"
                            value={form.name}
                            onChange={e => setForm({...form, name: e.target.value})}
                            required
                        />
                        {errors.name && <p className="form-error">{errors.name[0]}</p>}
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            placeholder="email@example.com"
                            value={form.email}
                            onChange={e => setForm({...form, email: e.target.value})}
                            required
                        />
                        {errors.email && <p className="form-error">{errors.email[0]}</p>}
                    </div>
                    <div className="form-group">
                        <label>Fjalëkalimi</label>
                        <input
                            type="password"
                            placeholder="Minimum 8 karaktere"
                            value={form.password}
                            onChange={e => setForm({...form, password: e.target.value})}
                            required
                        />
                        {errors.password && <p className="form-error">{errors.password[0]}</p>}
                    </div>
                    <div className="form-group">
                        <label>Konfirmo fjalëkalimin</label>
                        <input
                            type="password"
                            placeholder="Përsërit fjalëkalimin"
                            value={form.password_confirmation}
                            onChange={e => setForm({...form, password_confirmation: e.target.value})}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%', marginTop: '0.5rem' }}
                        disabled={loading}
                    >
                        {loading ? 'Duke u regjistruar...' : 'Regjistrohu'}
                    </button>
                </form>

                <p className="form-link">
                    Ke llogari? <Link to="/login">Hyr këtu</Link>
                </p>
            </div>
        </div>
    );
}