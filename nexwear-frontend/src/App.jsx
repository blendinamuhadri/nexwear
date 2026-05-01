import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Navbar          from './components/Navbar';
import Footer          from './components/Footer';
import ProtectedRoute  from './components/ProtectedRoute';
import Home            from './pages/Home';
import Shop            from './pages/Shop';
import ProductDetail   from './pages/ProductDetail';
import Cart            from './pages/Cart';
import Checkout        from './pages/Checkout';
import Login           from './pages/Login';
import Register        from './pages/Register';
import Orders          from './pages/Orders';
import NotFound        from './pages/NotFound';
import AdminLayout     from './pages/admin/AdminLayout';
import Dashboard       from './pages/admin/Dashboard';
import AdminProducts   from './pages/admin/AdminProducts';
import AdminOrders     from './pages/admin/AdminOrders';
import AdminUsers      from './pages/admin/AdminUsers';
import About   from './pages/About';
import Contact from './pages/Contact';
import FAQ     from './pages/FAQ';
import Returns from './pages/Returns';
import Toast from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import Wishlist from './pages/Wishlist';
import './App.css';

function PublicLayout() {
    return (
        <div className="app">
            <Navbar />
            <main className="main-content">
                <Routes>
                    <Route path="/"            element={<Home />} />
                    <Route path="/shop"        element={<Shop />} />
                    <Route path="/product/:id" element={<ProductDetail />} />
                    <Route path="/login"       element={<Login />} />
                    <Route path="/register"    element={<Register />} />
                    <Route path="/cart"        element={<ProtectedRoute><Cart /></ProtectedRoute>} />
                    <Route path="/checkout"    element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
                    <Route path="/orders"      element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                    <Route path="/about"   element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/faq"     element={<FAQ />} />
                    <Route path="/returns" element={<Returns />} />
                    <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
                    <Route path="*"            element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <CartProvider>
                  <Toast />
                  <ScrollToTop />
                    <Routes>
                        <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                            <Route index           element={<Dashboard />} />
                            <Route path="products" element={<AdminProducts />} />
                            <Route path="orders"   element={<AdminOrders />} />
                            <Route path="users"    element={<AdminUsers />} />
                        </Route>
                        <Route path="*" element={<PublicLayout />} />
                    </Routes>
                </CartProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}