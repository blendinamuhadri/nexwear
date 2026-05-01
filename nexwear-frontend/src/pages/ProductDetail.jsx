import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { showToast } from '../components/Toast';

export default function ProductDetail() {
    const { id }                  = useParams();
    const [product, setProduct]   = useState(null);
    const [loading, setLoading]   = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [added, setAdded]       = useState(false);
    const [wishlisted, setWishlisted] = useState(false);
    const [reviews, setReviews]   = useState([]);
    const [avgRating, setAvgRating] = useState(0);
    const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
    const [submittingReview, setSubmittingReview] = useState(false);
    const { addToCart }           = useCart();
    const { user }                = useAuth();
    const navigate                = useNavigate();

    useEffect(() => {
        api.get(`/products/${id}`)
            .then(res => setProduct(res.data))
            .catch(() => navigate('/shop'))
            .finally(() => setLoading(false));

        fetchReviews();

        if (user) {
            api.get(`/wishlist/${id}`)
                .then(res => setWishlisted(res.data.wishlisted))
                .catch(() => {});
        }
    }, [id]);

    const fetchReviews = () => {
        api.get(`/products/${id}/reviews`)
            .then(res => {
                setReviews(res.data.reviews);
                setAvgRating(res.data.avg_rating);
            }).catch(() => {});
    };

    const handleAddToCart = async () => {
        if (!user) { navigate('/login'); return; }
        const success = await addToCart(product.id, quantity);
        if (success) {
            setAdded(true);
            showToast(`${product.name} u shtua në shportë!`);
            setTimeout(() => setAdded(false), 2000);
        }
    };

    const handleWishlist = async () => {
        if (!user) { navigate('/login'); return; }
        const res = await api.post(`/wishlist/${id}`);
        setWishlisted(res.data.wishlisted);
        showToast(res.data.message);
    };

    const handleReview = async (e) => {
        e.preventDefault();
        if (!user) { navigate('/login'); return; }
        setSubmittingReview(true);
        try {
            await api.post(`/products/${id}/reviews`, reviewForm);
            showToast('Vlerësimi u shtua!');
            setReviewForm({ rating: 5, comment: '' });
            fetchReviews();
        } catch (err) {
            showToast(err.response?.data?.message || 'Gabim!', 'error');
        } finally {
            setSubmittingReview(false);
        }
    };

    const renderStars = (rating) => '★'.repeat(rating) + '☆'.repeat(5 - rating);

    if (loading) return <div className="loading"><div className="spinner"></div></div>;
    if (!product) return null;

    return (
        <div className="container" style={{ padding: '3rem 1.5rem' }}>
            <div className="breadcrumb">
                <Link to="/">Kryefaqja</Link><span>›</span>
                <Link to="/shop">Dyqani</Link><span>›</span>
                <Link to={`/shop?category_id=${product.category_id}`}>{product.category?.name}</Link>
                <span>›</span><span>{product.name}</span>
            </div>

            <div className="product-detail">
                <div className="product-detail-image">
                    <img src={product.image} alt={product.name} />
                </div>

                <div className="product-detail-info">
                    <span className="product-detail-category">{product.category?.name}</span>
                    <h1 className="product-detail-name">{product.name}</h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0.5rem 0' }}>
                        <span style={{ color: '#f59e0b', fontSize: '1.3rem' }}>{renderStars(Math.round(avgRating))}</span>
                        <span style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>
                            {avgRating > 0 ? `${avgRating} (${reviews.length} vlerësime)` : 'Pa vlerësime ende'}
                        </span>
                    </div>

                    <p className="product-detail-price">€{product.price}</p>
                    <p className="product-detail-desc">{product.description}</p>

                    <div className="product-detail-stock">
                        {product.stock > 0 ? (
                            <span className="stock-badge stock-in">{product.stock} në stok</span>
                        ) : (
                            <span className="stock-badge stock-out">Pa stok</span>
                        )}
                    </div>

                    {product.stock > 0 && (
                        <div className="product-detail-actions">
                            <div className="quantity-selector">
                                <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                                <span>{quantity}</span>
                                <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}>+</button>
                            </div>
                            <button
                                className={`btn ${added ? 'btn-secondary' : 'btn-primary'}`}
                                style={{ flex: 1 }}
                                onClick={handleAddToCart}
                            >
                                {added ? '✓ U shtua!' : '+ Shto në shportë'}
                            </button>
                        </div>
                    )}

                    <button
                        onClick={handleWishlist}
                        className="wishlist-btn"
                        style={{ marginTop: '0.75rem' }}
                    >
                        {wishlisted ? '❤️ Në Wishlist' : '🤍 Shto në Wishlist'}
                    </button>

                    <Link to="/shop" className="btn btn-outline" style={{ marginTop: '0.75rem', display: 'block', textAlign: 'center' }}>
                        ← Kthehu te dyqani
                    </Link>
                </div>
            </div>

            {/* Reviews Section */}
            <div className="reviews-section">
                <h2 className="section-title" style={{ fontSize: '1.5rem' }}>
                    Vlerësimet ({reviews.length})
                </h2>

                {/* Review Form */}
                {user && (
                    <div className="review-form">
                        <h3>Lini vlerësimin tuaj</h3>
                        <form onSubmit={handleReview}>
                            <div className="star-rating">
                                {[5,4,3,2,1].map(star => (
                                    <button
                                        key={star}
                                        type="button"
                                        className={`star-btn ${reviewForm.rating >= star ? 'active' : ''}`}
                                        onClick={() => setReviewForm({...reviewForm, rating: star})}
                                    >
                                        ★
                                    </button>
                                ))}
                                <span style={{ color: 'var(--text2)', fontSize: '0.9rem' }}>
                                    {reviewForm.rating}/5
                                </span>
                            </div>
                            <div className="form-group">
                                <textarea
                                    rows={3}
                                    placeholder="Shkruani komentin tuaj (opsional)..."
                                    value={reviewForm.comment}
                                    onChange={e => setReviewForm({...reviewForm, comment: e.target.value})}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary" disabled={submittingReview}>
                                {submittingReview ? 'Duke dërguar...' : 'Dërgo Vlerësimin'}
                            </button>
                        </form>
                    </div>
                )}

                {/* Reviews List */}
                <div className="reviews-list">
                    {reviews.length === 0 ? (
                        <div className="empty-state" style={{ padding: '2rem' }}>
                            <p>Nuk ka vlerësime ende. Bëhu i pari!</p>
                        </div>
                    ) : (
                        reviews.map(review => (
                            <div key={review.id} className="review-card">
                                <div className="review-header">
                                    <div className="review-user">
                                        <div className="review-avatar">
                                            {review.user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <strong>{review.user?.name}</strong>
                                            <p>{new Date(review.created_at).toLocaleDateString('sq-AL')}</p>
                                        </div>
                                    </div>
                                    <span style={{ color: '#f59e0b', fontSize: '1.1rem' }}>
                                        {renderStars(review.rating)}
                                    </span>
                                </div>
                                {review.comment && (
                                    <p className="review-comment">{review.comment}</p>
                                )}
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}