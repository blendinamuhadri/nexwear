<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
    // Veshje Burra (category_id: 1)
    ['name' => 'Xhaketë Lëkure Premium', 'slug' => 'xhakete-lekure-premium', 'category_id' => 1, 'price' => 89.99, 'stock' => 15, 'description' => 'Xhaketë lëkure cilësore për burra, stil modern.', 'image' => 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500'],
    ['name' => 'Bluze Casual', 'slug' => 'bluze-casual', 'category_id' => 1, 'price' => 24.99, 'stock' => 30, 'description' => 'Bluze pambuku e rehatshme për çdo ditë.', 'image' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
    ['name' => 'Pantallona Jeans Slim', 'slug' => 'pantallona-jeans-slim', 'category_id' => 1, 'price' => 49.99, 'stock' => 25, 'description' => 'Jeans slim fit, cilësi e lartë.', 'image' => 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500'],
    ['name' => 'Këmishë Formale', 'slug' => 'kemishe-formale', 'category_id' => 1, 'price' => 39.99, 'stock' => 20, 'description' => 'Këmishë elegante për raste formale.', 'image' => 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=500'],
    ['name' => 'Pallto Dimri', 'slug' => 'pallto-dimri', 'category_id' => 1, 'price' => 119.99, 'stock' => 10, 'description' => 'Pallto e ngrohtë për dimër.', 'image' => 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=500'],

    // Veshje Gra (category_id: 2)
    ['name' => 'Fustan Verëror', 'slug' => 'fustan-veror', 'category_id' => 2, 'price' => 45.99, 'stock' => 20, 'description' => 'Fustan i lehtë dhe elegant për verë.', 'image' => 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=500'],
    ['name' => 'Bluzë me Lule', 'slug' => 'bluze-me-lule', 'category_id' => 2, 'price' => 29.99, 'stock' => 25, 'description' => 'Bluzë e bukur me motive lulesh.', 'image' => 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=500'],
    ['name' => 'Pantallona Elegante', 'slug' => 'pantallona-elegante', 'category_id' => 2, 'price' => 54.99, 'stock' => 18, 'description' => 'Pantallona elegante për gra.', 'image' => 'https://images.unsplash.com/photo-1594938298603-c8148c4b4e7c?w=500'],
    ['name' => 'Xhaketë e Lehtë', 'slug' => 'xhakete-e-lehte', 'category_id' => 2, 'price' => 69.99, 'stock' => 12, 'description' => 'Xhaketë e lehtë për pranverë.', 'image' => 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=500'],
    ['name' => 'Fustan Mbrëmjeje', 'slug' => 'fustan-mbremjeje', 'category_id' => 2, 'price' => 89.99, 'stock' => 8, 'description' => 'Fustan elegant për mbrëmje speciale.', 'image' => 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=500'],

    // Aksesore (category_id: 3)
    ['name' => 'Çantë Lëkure', 'slug' => 'cante-lekure', 'category_id' => 3, 'price' => 79.99, 'stock' => 15, 'description' => 'Çantë lëkure autentike, stil klasik.', 'image' => 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500'],
    ['name' => 'Rrip Lëkure', 'slug' => 'rrip-lekure', 'category_id' => 3, 'price' => 19.99, 'stock' => 40, 'description' => 'Rrip lëkure cilësor për burra dhe gra.', 'image' => 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
    ['name' => 'Shall Kashmir', 'slug' => 'shall-kashmir', 'category_id' => 3, 'price' => 34.99, 'stock' => 22, 'description' => 'Shall i butë nga kashmir natyral.', 'image' => 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500'],
    ['name' => 'Kapelë Dimri', 'slug' => 'kapele-dimri', 'category_id' => 3, 'price' => 14.99, 'stock' => 35, 'description' => 'Kapelë e ngrohtë për dimër.', 'image' => 'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=500'],

    // Këpucë (category_id: 4)
    ['name' => 'Këpucë Klasike', 'slug' => 'kepuce-klasike', 'category_id' => 4, 'price' => 89.99, 'stock' => 15, 'description' => 'Këpucë klasike lëkure për burra.', 'image' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
    ['name' => 'Stiletto Elegante', 'slug' => 'stiletto-elegante', 'category_id' => 4, 'price' => 74.99, 'stock' => 12, 'description' => 'Stiletto elegant për gra.', 'image' => 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500'],
    ['name' => 'Sneakers Urban', 'slug' => 'sneakers-urban', 'category_id' => 4, 'price' => 64.99, 'stock' => 20, 'description' => 'Sneakers moderne për stil urban.', 'image' => 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500'],

    // Sportive (category_id: 5)
    ['name' => 'Set Stërvitjeje', 'slug' => 'set-stervitjeje', 'category_id' => 5, 'price' => 54.99, 'stock' => 18, 'description' => 'Set i plotë për palestër.', 'image' => 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=500'],
    ['name' => 'Xhaketë Vrapimi', 'slug' => 'xhakete-vrapimi', 'category_id' => 5, 'price' => 44.99, 'stock' => 22, 'description' => 'Xhaketë e lehtë për vrapim.', 'image' => 'https://images.unsplash.com/photo-1556906781-9a412961a28c?w=500'],
    ['name' => 'Pantallona Yoga', 'slug' => 'pantallona-yoga', 'category_id' => 5, 'price' => 34.99, 'stock' => 30, 'description' => 'Pantallona elastike për yoga.', 'image' => 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=500'],
];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
