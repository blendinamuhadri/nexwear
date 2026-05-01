# NexWear - Database ERD

## Tabelat dhe Relacionet

### users
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| name | varchar | Emri |
| email | varchar UNIQUE | Email |
| password | varchar | Fjalëkalimi (hashed) |
| is_admin | boolean | Roli admin |
| created_at | timestamp | Data e krijimit |

### categories
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| name | varchar | Emri i kategorisë |
| slug | varchar UNIQUE | URL slug |

### products
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| category_id | FK → categories | Kategoria |
| name | varchar | Emri i produktit |
| slug | varchar UNIQUE | URL slug |
| description | text | Përshkrimi |
| price | decimal | Çmimi |
| stock | integer | Stoku |
| image | varchar | URL e imazhit |
| is_active | boolean | Aktiv/Joaktiv |

### orders
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| user_id | FK → users | Përdoruesi |
| total | decimal | Totali |
| status | enum | pending/processing/completed/cancelled |
| address | varchar | Adresa |
| city | varchar | Qyteti |
| phone | varchar | Telefoni |

### order_items
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| order_id | FK → orders | Porosia |
| product_id | FK → products | Produkti |
| quantity | integer | Sasia |
| price | decimal | Çmimi në kohën e porosisë |

### cart_items
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| user_id | FK → users | Përdoruesi |
| product_id | FK → products | Produkti |
| quantity | integer | Sasia |

### wishlist
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| user_id | FK → users | Përdoruesi |
| product_id | FK → products | Produkti |

### reviews
| Kolona | Tipi | Përshkrimi |
|--------|------|------------|
| id | bigint PK | ID unik |
| user_id | FK → users | Përdoruesi |
| product_id | FK → products | Produkti |
| rating | integer | Vlerësimi (1-5) |
| comment | text | Komenti |

## Relacionet

- User → hasMany → Orders
- User → hasMany → CartItems
- User → hasMany → Wishlist
- User → hasMany → Reviews
- Category → hasMany → Products
- Product → belongsTo → Category
- Product → hasMany → OrderItems
- Product → hasMany → Reviews
- Order → belongsTo → User
- Order → hasMany → OrderItems
- OrderItem → belongsTo → Product