<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // \App\Models\User::factory(10)->create();

        $names = ['Alice', 'David', 'Frank', 'Grace'];
        foreach ($names as $name) {
            \App\Models\User::create([
                'name' => $name,
                'email' => Str::lower($name) . '@gmail.com',
                'phone' => '09' . rand(100000000, 999999999),
                'password' => bcrypt('password'),
            ]);
        }

        $products = [
            ['name' => 'iPhone 15 Pro', 'price' => 1200, 'stock' => 15, 'sku' => 'IPH-15P'],
            ['name' => 'Samsung Galaxy S24', 'price' => 1100, 'stock' => 10, 'sku' => 'SAM-S24'],
            ['name' => 'MacBook Air M2', 'price' => 1300, 'stock' => 5, 'sku' => 'MAC-A2'],
            ['name' => 'Sony WH-1000XM5', 'price' => 350, 'stock' => 20, 'sku' => 'SON-X5'],
            ['name' => 'Logitech G Pro Mouse', 'price' => 120, 'stock' => 30, 'sku' => 'LOG-GP'],
            ['name' => 'Keychron K2 Keyboard', 'price' => 90, 'stock' => 25, 'sku' => 'KEY-K2'],
            ['name' => 'Dell UltraSharp Monitor', 'price' => 500, 'stock' => 8, 'sku' => 'DEL-US'],
            ['name' => 'AirPods Pro 2', 'price' => 250, 'stock' => 40, 'sku' => 'AIR-P2'],
            ['name' => 'iPad Pro 11 inch', 'price' => 800, 'stock' => 12, 'sku' => 'IPA-P11'],
            ['name' => 'Apple Watch Series 9', 'price' => 400, 'stock' => 18, 'sku' => 'APW-S9'],
        ];

        foreach ($products as $item) {
            \App\Models\Product::create([
                'sku' => $item['sku'],
                'name' => $item['name'],
                'description' => $item['name'] . ' is a high-quality product in our inventory.',
                'price' => $item['price'],
                'stock' => $item['stock'],
            ]);
        }
    }
}
