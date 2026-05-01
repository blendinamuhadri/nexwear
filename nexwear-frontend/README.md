# 🎨 NexWear Frontend

Frontend i platformës NexWear E-Commerce, ndërtuar me **React** dhe **Vite**.

---

## 🛠️ Teknologjitë

| Teknologjia | Versioni | Roli |
|-------------|----------|------|
| React | 18 | UI Library |
| Vite | 5.x | Build Tool |
| React Router DOM | 6.x | Navigimi SPA |
| Axios | 1.x | HTTP Klient |
| CSS3 | - | Stilimi custom |

---

## ⚙️ Kërkesat

- ✅ Node.js >= 18.x
- ✅ npm >= 9.x
- ✅ Backend Laravel duke punuar në `http://localhost:8000`

---

## 🚀 Instalimi

```bash
# Instalo dependencies
npm install

# Krijo skedarin .env
echo "VITE_API_URL=http://localhost:8000/api" > .env

# Starto serverin
npm run dev
```

Hap browser te `http://localhost:5173`

---

## 📁 Struktura
src/
│
├── api/
│   └── axios.js              # Konfigurimi i Axios + interceptors
│
├── components/
│   ├── Footer.jsx            # Footer me linke
│   ├── Navbar.jsx            # Navigimi kryesor
│   ├── ProductCard.jsx       # Karta e produktit
│   ├── ProtectedRoute.jsx    # Mbrojtja e routes
│   ├── ScrollToTop.jsx       # Butoni scroll lart
│   └── Toast.jsx             # Njoftimet toast
│
├── context/
│   ├── AuthContext.jsx       # Menaxhimi i autentikimit
│   └── CartContext.jsx       # Menaxhimi i shportës
│
└── pages/
├── admin/
│   ├── AdminLayout.jsx   # Layout i panelit admin
│   ├── Dashboard.jsx     # Statistikat
│   ├── AdminProducts.jsx # Menaxhimi i produkteve
│   ├── AdminOrders.jsx   # Menaxhimi i porosive
│   └── AdminUsers.jsx    # Lista e përdoruesve
│
├── About.jsx             # Rreth Nesh
├── Cart.jsx              # Shporta
├── Checkout.jsx          # Checkout
├── Contact.jsx           # Kontakti
├── FAQ.jsx               # Pyetjet e shpeshta
├── Home.jsx              # Faqja kryesore
├── Login.jsx             # Hyrja
├── NotFound.jsx          # Faqja 404
├── Orders.jsx            # Historia e porosive
├── ProductDetail.jsx     # Detajet e produktit
├── Register.jsx          # Regjistrimi
├── Returns.jsx           # Politika e kthimeve
├── Shop.jsx              # Dyqani me filtra
└── Wishlist.jsx          # Lista e preferuara

---

## 🗺️ Routes

| Route | Komponenti | Qasja |
|-------|-----------|-------|
| `/` | Home | Publik |
| `/shop` | Shop | Publik |
| `/product/:id` | ProductDetail | Publik |
| `/login` | Login | Publik |
| `/register` | Register | Publik |
| `/about` | About | Publik |
| `/contact` | Contact | Publik |
| `/faq` | FAQ | Publik |
| `/returns` | Returns | Publik |
| `/cart` | Cart | 🔒 Login |
| `/checkout` | Checkout | 🔒 Login |
| `/orders` | Orders | 🔒 Login |
| `/wishlist` | Wishlist | 🔒 Login |
| `/admin` | Dashboard | 👑 Admin |
| `/admin/products` | AdminProducts | 👑 Admin |
| `/admin/orders` | AdminOrders | 👑 Admin |
| `/admin/users` | AdminUsers | 👑 Admin |

---

## 🔐 Autentikimi

Autentikimi menaxhohet me `AuthContext` duke përdorur `localStorage`:

```javascript
// Login
const { login } = useAuth();
await login(email, password);

// Logout
const { logout } = useAuth();
await logout();

// Kontrollo userin aktual
const { user } = useAuth();
if (user?.is_admin) { /* admin */ }
```

---

## 🛒 Shporta

Shporta menaxhohet me `CartContext`:

```javascript
const { cart, addToCart, removeFromCart, updateQuantity } = useCart();

// Shto produkt
await addToCart(productId, quantity);

// Hiq produkt
await removeFromCart(productId);

// Numri i produkteve
console.log(cart.count);
console.log(cart.total);
```

---

## 🎨 Design System

```css
--primary:    #1a1a2e  /* Navy i errët - background */
--secondary:  #16213e  /* Navy më i lehtë */
--accent:     #e94560  /* Kuq modern - butonat kryesorë */
--accent2:    #0f3460  /* Blu i thellë */
--success:    #2ecc71  /* Gjelbër - stoku */
--danger:     #e74c3c  /* Kuq - gabimet */
--gray:       #f5f5f5  /* Gri i lehtë - background */
```

---

## 📦 Komponentët kryesorë

### Navbar
- Logo NexWear
- Linket e navigimit
- Badge i shportës me numër
- Link Admin (vetëm për admin)
- Butonat Login/Register ose Dil
- Menu hamburger për mobile

### ProductCard
- Imazhi i produktit
- Kategoria dhe emri
- Çmimi
- Stoku (në stok / pa stok)
- Butoni + Shporta me toast notification

### Toast
```javascript
import { showToast } from '../components/Toast';

showToast('Produkti u shtua!');           // sukses
showToast('Ndodhi një gabim!', 'error');  // gabim
```

---

## 🔧 Komandat

```bash
npm run dev      # Starto serverin e zhvillimit
npm run build    # Build për prodhim
npm run preview  # Preview i build-it
```

---

## 📝 Licensa

© 2026 NexWear. Të gjitha të drejtat e rezervuara.

---

*Ndërtuar me ❤️ duke përdorur React & Vite*
