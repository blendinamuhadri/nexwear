import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-brand">
                    <div className="logo">Nex<span>Wear</span></div>
                    <p>Dyqani juaj i modës moderne. Cilësi, stil dhe komoditet në një vend.</p>
                </div>
                <div className="footer-col">
                    <h4>Navigimi</h4>
                    <Link to="/">Kryefaqja</Link>
                    <Link to="/shop">Dyqani</Link>
                    <Link to="/cart">Shporta</Link>
                    <Link to="/orders">Porositë</Link>
                </div>
                <div className="footer-col">
                    <h4>Informacion</h4>
                    <Link to="/about">Rreth Nesh</Link>
                    <Link to="/contact">Kontakti</Link>
                    <Link to="/faq">FAQ</Link>
                    <Link to="/returns">Kthimet</Link>
                </div>
                <div className="footer-col">
                    <h4>Kontakti</h4>
                    <a href="mailto:info@nexwear.com">info@nexwear.com</a>
                    <a href="tel:+38344000000">+383 44 000 000</a>
                    <span>Prishtinë, Kosovë</span>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© 2026 NexWear. Të gjitha të drejtat e rezervuara.</p>
            </div>
        </footer>
    );
}