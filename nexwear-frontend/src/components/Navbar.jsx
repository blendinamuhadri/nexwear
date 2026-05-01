import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
    const { user, logout }  = useAuth();
    const { cart }          = useCart();
    const navigate          = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    Nex<span>Wear</span>
                </Link>

                <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    <Link to="/"     onClick={() => setMenuOpen(false)}>Kryefaqja</Link>
                    <Link to="/shop" onClick={() => setMenuOpen(false)}>Dyqani</Link>
                    {user ? (
    <>
        <Link to="/orders" onClick={() => setMenuOpen(false)}>Porositë</Link>
        <Link to="/wishlist" onClick={() => setMenuOpen(false)}>❤️ Wishlist</Link>
        <Link to="/cart" onClick={() => setMenuOpen(false)} className="cart-link">
            Shporta
            {cart.count > 0 && <span className="cart-badge">{cart.count}</span>}
        </Link>
        {user?.is_admin && (
            <Link to="/admin" onClick={() => setMenuOpen(false)} style={{ color: 'var(--accent)', fontWeight: 700 }}>
                ⚙️ Admin
            </Link>
        )}
        <button onClick={handleLogout} className="btn-logout">Dil</button>
    </>
) : (
    <>
        <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-login">Hyr</Link>
        <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-register">Regjistrohu</Link>
    </>
)}
                </div>

                <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
                    <span></span><span></span><span></span>
                </button>
            </div>
        </nav>
    );
}