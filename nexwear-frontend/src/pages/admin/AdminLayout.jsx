import { NavLink, useNavigate, Outlet, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-logo">
                    <Link to="/">Nex<span>Wear</span></Link>
                    <p>Panel Admin</p>
                </div>
                <nav className="admin-nav">
                    <NavLink to="/admin" end>📊 Dashboard</NavLink>
                    <NavLink to="/admin/products">📦 Produktet</NavLink>
                    <NavLink to="/admin/orders">🛒 Porositë</NavLink>
                    <NavLink to="/admin/users">👥 Përdoruesit</NavLink>
                </nav>
                <div className="admin-user">
                    <p>{user?.name}</p>
                    <button onClick={handleLogout}>Dil</button>
                </div>
            </aside>
            <main className="admin-main">
                <Outlet />
            </main>
        </div>
    );
}