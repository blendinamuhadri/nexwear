import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';

export default function Shop() {
    const [products, setProducts]     = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading]       = useState(true);
    const [pagination, setPagination] = useState({});
    const [searchParams, setSearchParams] = useSearchParams();

    const [filters, setFilters] = useState({
        search:      searchParams.get('search')      || '',
        category_id: searchParams.get('category_id') || '',
        min_price:   searchParams.get('min_price')   || '',
        max_price:   searchParams.get('max_price')   || '',
        sort_by:     searchParams.get('sort_by')     || 'created_at',
        sort_order:  searchParams.get('sort_order')  || 'desc',
        page:        searchParams.get('page')        || 1,
    });

    useEffect(() => {
        api.get('/categories').then(res => setCategories(res.data));
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [filters]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params = Object.fromEntries(
                Object.entries(filters).filter(([_, v]) => v !== '')
            );
            const res = await api.get('/products', { params });
            setProducts(res.data.data);
            setPagination(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const handleFilter = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
    };

    const handleSearch = (e) => {
        e.preventDefault();
        fetchProducts();
    };

    const clearFilters = () => {
        setFilters({
            search: '', category_id: '', min_price: '',
            max_price: '', sort_by: 'created_at', sort_order: 'desc', page: 1,
        });
    };

    return (
        <div className="shop-page">
            {/* Header */}
            <div className="shop-header">
                <div className="container">
                    <h1>Dyqani</h1>
                    <p>{pagination.total || 0} produkte të disponueshme</p>
                </div>
            </div>

            <div className="container shop-container">
                {/* Sidebar Filters */}
                <aside className="shop-sidebar">
                    <div className="sidebar-header">
                        <h3>Filtrat</h3>
                        <button onClick={clearFilters} className="clear-filters">Pastro</button>
                    </div>

                    {/* Kërkim */}
                    <div className="filter-group">
                        <label>Kërko</label>
                        <form onSubmit={handleSearch}>
                            <input
                                type="text"
                                placeholder="Kërko produkte..."
                                value={filters.search}
                                onChange={e => handleFilter('search', e.target.value)}
                            />
                        </form>
                    </div>

                    {/* Kategoritë */}
                    <div className="filter-group">
                        <label>Kategoria</label>
                        <div className="category-filters">
                            <button
                                className={`cat-btn ${!filters.category_id ? 'active' : ''}`}
                                onClick={() => handleFilter('category_id', '')}
                            >
                                Të gjitha
                            </button>
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    className={`cat-btn ${filters.category_id == cat.id ? 'active' : ''}`}
                                    onClick={() => handleFilter('category_id', cat.id)}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Çmimi */}
                    <div className="filter-group">
                        <label>Çmimi (€)</label>
                        <div className="price-inputs">
                            <input
                                type="number"
                                placeholder="Min"
                                value={filters.min_price}
                                onChange={e => handleFilter('min_price', e.target.value)}
                            />
                            <span>—</span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={filters.max_price}
                                onChange={e => handleFilter('max_price', e.target.value)}
                            />
                        </div>
                    </div>

                    {/* Renditja */}
                    <div className="filter-group">
                        <label>Rendit sipas</label>
                        <select
                            value={`${filters.sort_by}_${filters.sort_order}`}
                            onChange={e => {
                                const [sort_by, sort_order] = e.target.value.split('_');
                                setFilters(prev => ({ ...prev, sort_by, sort_order, page: 1 }));
                            }}
                        >
                            <option value="created_at_desc">Më të rejat</option>
                            <option value="created_at_asc">Më të vjetrat</option>
                            <option value="price_asc">Çmimi: i ulët → i lartë</option>
                            <option value="price_desc">Çmimi: i lartë → i ulët</option>
                            <option value="name_asc">Emri: A → Z</option>
                        </select>
                    </div>
                </aside>

                {/* Products Grid */}
                <div className="shop-content">
                    {loading ? (
                        <div className="loading"><div className="spinner"></div></div>
                    ) : products.length === 0 ? (
                        <div className="empty-state">
                            <h3>Nuk u gjet asnjë produkt</h3>
                            <p>Provo të ndryshosh filtrat</p>
                            <button onClick={clearFilters} className="btn btn-primary">Pastro Filtrat</button>
                        </div>
                    ) : (
                        <>
                            <div className="products-grid">
                                {products.map(product => (
                                    <ProductCard key={product.id} product={product} />
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination.last_page > 1 && (
                                <div className="pagination">
                                    {Array.from({ length: pagination.last_page }, (_, i) => i + 1).map(page => (
                                        <button
                                            key={page}
                                            className={`page-btn ${filters.page == page ? 'active' : ''}`}
                                            onClick={() => setFilters(prev => ({ ...prev, page }))}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}