import { useState, useEffect } from 'react';
import api from '../../api/axios';

export default function AdminProducts() {
    const [products, setProducts]     = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading]       = useState(true);
    const [showForm, setShowForm]     = useState(false);
    const [editProduct, setEditProduct] = useState(null);
    const [form, setForm] = useState({
        name: '', category_id: '', price: '', stock: '', description: '', image: ''
    });

    useEffect(() => {
        fetchProducts();
        api.get('/categories').then(res => setCategories(res.data));
    }, []);

    const fetchProducts = () => {
        api.get('/products?per_page=100')
            .then(res => setProducts(res.data.data))
            .finally(() => setLoading(false));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editProduct) {
                await api.put(`/admin/products/${editProduct.id}`, form);
            } else {
                await api.post('/admin/products', form);
            }
            setShowForm(false);
            setEditProduct(null);
            setForm({ name: '', category_id: '', price: '', stock: '', description: '', image: '' });
            fetchProducts();
        } catch (err) {
            alert('Gabim: ' + (err.response?.data?.message || 'Ndodhi një gabim'));
        }
    };

    const handleEdit = (product) => {
        setEditProduct(product);
        setForm({
            name: product.name,
            category_id: product.category_id,
            price: product.price,
            stock: product.stock,
            description: product.description || '',
            image: product.image || '',
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('A jeni i sigurt?')) return;
        await api.delete(`/admin/products/${id}`);
        fetchProducts();
    };

    return (
        <div className="admin-page">
            <div className="admin-page-header">
                <h1 className="admin-title">Produktet</h1>
                <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditProduct(null); setForm({ name: '', category_id: '', price: '', stock: '', description: '', image: '' }); }}>
                    {showForm ? 'Anulo' : '+ Produkt i ri'}
                </button>
            </div>

            {showForm && (
                <div className="admin-card" style={{ marginBottom: '2rem' }}>
                    <h3>{editProduct ? 'Edito Produktin' : 'Produkt i ri'}</h3>
                    <form onSubmit={handleSubmit} className="admin-form">
                        <div className="admin-form-grid">
                            <div className="form-group">
                                <label>Emri</label>
                                <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} required />
                            </div>
                            <div className="form-group">
                                <label>Kategoria</label>
                                <select value={form.category_id} onChange={e => setForm({...form, category_id: e.target.value})} required>
                                    <option value="">Zgjidh kategorinë</option>
                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Çmimi (€)</label>
                                <input type="number" step="0.01" value={form.price} onChange={e => setForm({...form, price: e.target.value})} required />
                            </div>
                            <div className="form-group">
                                <label>Stoku</label>
                                <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} required />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1/-1' }}>
                                <label>URL e imazhit</label>
                                <input value={form.image} onChange={e => setForm({...form, image: e.target.value})} placeholder="https://..." />
                            </div>
                            <div className="form-group" style={{ gridColumn: '1/-1' }}>
                                <label>Përshkrimi</label>
                                <textarea rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            {editProduct ? 'Ruaj ndryshimet' : 'Shto Produktin'}
                        </button>
                    </form>
                </div>
            )}

            <div className="admin-card">
                {loading ? <div className="loading"><div className="spinner"></div></div> : (
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Imazhi</th>
                                <th>Emri</th>
                                <th>Kategoria</th>
                                <th>Çmimi</th>
                                <th>Stoku</th>
                                <th>Veprimet</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product.id}>
                                    <td><img src={product.image} alt={product.name} style={{ width: 50, height: 50, objectFit: 'cover', borderRadius: 6 }} /></td>
                                    <td style={{ fontWeight: 600 }}>{product.name}</td>
                                    <td>{product.category?.name}</td>
                                    <td style={{ color: 'var(--accent)', fontWeight: 700 }}>€{product.price}</td>
                                    <td>
                                        <span style={{ color: product.stock < 5 ? 'var(--danger)' : 'var(--success)', fontWeight: 700 }}>
                                            {product.stock}
                                        </span>
                                    </td>
                                    <td>
                                        <button className="btn-table-edit" onClick={() => handleEdit(product)}>✏️</button>
                                        <button className="btn-table-delete" onClick={() => handleDelete(product.id)}>🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}