# 🛍️ NexWear - E-Commerce Platform

NexWear është një platformë moderne e-commerce për veshje dhe aksesore, ndërtuar me **Laravel** (backend) dhe **React** (frontend).

![NexWear](https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1200&h=400&fit=crop)

---

## 📋 Përmbajtja

- [Teknologjitë](#teknologjitë)
- [Kërkesat](#kërkesat)
- [Instalimi](#instalimi)
- [Struktura](#struktura)
- [API Endpoints](#api-endpoints)
- [Funksionalitetet](#funksionalitetet)
- [Databaza](#databaza)
- [Llogaria Admin](#llogaria-admin)

---

## 🛠️ Teknologjitë

### Backend
| Teknologjia | Versioni | Roli |
|-------------|----------|------|
| PHP | 8.2 | Gjuha e programimit |
| Laravel | 11 | Framework backend |
| MySQL | 8.0 | Baza e të dhënave |
| Laravel Sanctum | 4.x | Autentikimi API |

### Frontend
| Teknologjia | Versioni | Roli |
|-------------|----------|------|
| React | 18 | UI Library |
| Vite | 5.x | Build Tool |
| React Router | 6.x | Navigimi |
| Axios | 1.x | HTTP Klient |
| CSS3 | - | Stilimi custom |

---

## ⚙️ Kërkesat

Sigurohuni që keni të instaluara:

- ✅ PHP >= 8.2
- ✅ Composer >= 2.x
- ✅ Node.js >= 18.x
- ✅ MySQL >= 8.0
- ✅ Git

---

## 🚀 Instalimi

### 1. Klono projektin

```bash
git clone https://github.com/username/nexwear.git
```

### 2. Backend - Laravel

```bash
# Hyr në dosjen e backend-it
cd shop

# Instalo dependencies
composer install

# Kopjo .env
cp .env.example .env

# Gjenero application key
php artisan key:generate
```

Konfiguro `.env` me të dhënat e databazës:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=shop
DB_USERNAME=root
DB_PASSWORD=
```

```bash
# Ekzekuto migracionet dhe seeders
php artisan migrate --seed

# Starto serverin
php artisan serve
```

### 3. Frontend - React

```bash
# Hyr në dosjen e frontend-it
cd nexwear-frontend

# Instalo dependencies
npm install

# Krijo .env
echo "VITE_API_URL=http://localhost:8000/api" > .env

# Starto serverin
npm run dev
```

### 4. Hap në browser

| Shërbimi | URL |
|----------|-----|
| 🌐 Frontend | http://localhost:5173 |
| 🔧 Backend API | http://localhost:8000/api |
| 🗄️ phpMyAdmin | http://localhost/phpmyadmin |
| ⚙️ Admin Panel | http://localhost:5173/admin |

---

## 📁 Struktura e Projektit
