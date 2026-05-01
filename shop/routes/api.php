<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\WishlistController;

// Auth routes — publike
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login']);
});

// Routes publike
Route::get('/categories',      [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::get('/products',        [ProductController::class, 'index']);
Route::get('/products/{id}',   [ProductController::class, 'show']);

// Routes që kërkojnë autentikimi
Route::middleware('auth:sanctum')->group(function () {

    // Auth
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me',      [AuthController::class, 'me']);

    // Cart
    Route::get('/cart',                [CartController::class, 'index']);
    Route::post('/cart/add',           [CartController::class, 'add']);
    Route::put('/cart/{productId}',    [CartController::class, 'update']);
    Route::delete('/cart/{productId}', [CartController::class, 'remove']);
    Route::delete('/cart',             [CartController::class, 'clear']);

    // Orders
    Route::get('/orders',               [OrderController::class, 'index']);
    Route::post('/orders',              [OrderController::class, 'store']);
    Route::get('/orders/{id}',          [OrderController::class, 'show']);
    Route::patch('/orders/{id}/cancel', [OrderController::class, 'cancel']);
     // Reviews
    Route::get('/products/{productId}/reviews',    [ReviewController::class, 'index']);
    Route::post('/products/{productId}/reviews',   [ReviewController::class, 'store']);
    Route::delete('/products/{productId}/reviews', [ReviewController::class, 'destroy']);

    // Wishlist
    Route::get('/wishlist',              [WishlistController::class, 'index']);
    Route::post('/wishlist/{productId}', [WishlistController::class, 'toggle']);
    Route::get('/wishlist/{productId}',  [WishlistController::class, 'check']);

    // Admin routes
    Route::middleware('admin')->prefix('admin')->group(function () {
        Route::get('/dashboard',            [AdminController::class, 'dashboard']);
        Route::get('/users',                [AdminController::class, 'users']);
        Route::get('/orders',               [AdminController::class, 'orders']);
        Route::patch('/orders/{id}/status', [AdminController::class, 'updateOrderStatus']);
        Route::post('/products',            [AdminController::class, 'storeProduct']);
        Route::put('/products/{id}',        [AdminController::class, 'updateProduct']);
        Route::delete('/products/{id}',     [AdminController::class, 'deleteProduct']);
    });

});
Route::get('/products/{productId}/reviews', [ReviewController::class, 'index']);