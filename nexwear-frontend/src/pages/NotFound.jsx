import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
            <h1 style={{ fontSize: '8rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>404</h1>
            <h2 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--primary)', marginBottom: '1rem' }}>
                Faqja nuk u gjet
            </h2>
            <p style={{ color: 'var(--text2)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                Faqja që po kërkoni nuk ekziston ose është zhvendosur.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/" className="btn btn-primary">Kryefaqja</Link>
                <Link to="/shop" className="btn btn-outline">Dyqani</Link>
            </div>
        </div>
    );
}