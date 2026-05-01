<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            ['name' => 'Veshje Burra',  'slug' => 'veshje-burra'],
            ['name' => 'Veshje Gra',    'slug' => 'veshje-gra'],
            ['name' => 'Aksesore',      'slug' => 'aksesore'],
            ['name' => 'Këpucë',        'slug' => 'kepuce'],
            ['name' => 'Sportive',      'slug' => 'sportive'],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}