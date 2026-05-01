import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Home() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading]   = useState(true);

    useEffect(() => {
        api.get('/products?sort_by=created_at&sort_order=desc')
            .then(res => setProducts(res.data.data.slice(0, 8)))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <div className="home">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="hero-badge">Koleksioni i Ri 2026</span>
                    <h1>Stili i ri fillon <span>këtu</span></h1>
                    <p>Zbulo koleksionin më të fundit të veshjeve dhe aksesoreve. Cilësi premium, çmime të arsyeshme.</p>
                    <div className="hero-buttons">
                        <Link to="/shop" className="btn btn-primary">Shfleto Dyqanin</Link>
                        <Link to="/register" className="btn btn-outline-white">Regjistrohu Falas</Link>
                    </div>
                    <div className="hero-stats">
                        <div className="stat">
                            <strong>500+</strong>
                            <span>Produkte</span>
                        </div>
                        <div className="stat">
                            <strong>50+</strong>
                            <span>Brande</span>
                        </div>
                        <div className="stat">
                            <strong>24/7</strong>
                            <span>Support</span>
                        </div>
                    </div>
                </div>
                <div className="hero-image">
                    <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600" alt="NexWear Hero" />
                </div>
            </section>

            {/* Categories Section */}
            <section className="categories-section container">
                <h2 className="section-title">Shfleto Kategoritë</h2>
                <div className="categories-grid">
                    {[
                        { name: 'Veshje Burra',  img: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400', id: 1 },
                        { name: 'Veshje Gra',    img: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400', id: 2 },
                        { name: 'Aksesore',      img: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400', id: 3 },
                        { name: 'Këpucë',        img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', id: 4 },
                        { name: 'Sportive',      img: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=400', id: 5 },
                    ].map(cat => (
                        <Link to={`/shop?category_id=${cat.id}`} className="category-card" key={cat.id}>
                            <img src={cat.img} alt={cat.name} />
                            <div className="category-overlay">
                                <span>{cat.name}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Featured Products */}
            <section className="featured-section container">
                <div className="section-header">
                    <h2 className="section-title">Produktet e Fundit</h2>
                    <Link to="/shop" className="see-all">Shiko të gjitha →</Link>
                </div>
                {loading ? (
                    <div className="loading"><div className="spinner"></div></div>
                ) : (
                    <div className="products-grid">
                        {products.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>

            {/* Banner Section */}
            <section className="banner-section">
                <div className="banner-content">
                    <h2>Dorëzim Falas</h2>
                    <p>Për çdo porosi mbi 50€ — dorëzim falas në të gjithë Kosovën</p>
                    <Link to="/shop" className="btn btn-primary">Porosit Tani</Link>
                </div>
            </section>
        </div>
    );
}