<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AnimalController;
use App\Http\Controllers\AlimentationController;
use App\Http\Controllers\InformationVariableController;
use App\Http\Controllers\SoinController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AlimentController;
use App\Http\Controllers\StockMovementController;

// ─── Routes publiques : Authentification ─────────────────────────────────────
Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register']);
    Route::post('/login',    [AuthController::class, 'login'])->name('login');
});

// ─── Route publique : Contact ────────────────────────────────────────────────
Route::post('/contact', [\App\Http\Controllers\ContactController::class, 'send']);

// ─── Routes publiques : Page d'accueil, Boutique et Commandes ───────────────
Route::get('/carousel-images/active', [\App\Http\Controllers\CarouselImageController::class, 'active']);
Route::get('/products', [\App\Http\Controllers\ProductController::class, 'index']);
Route::get('/products/{id}', [\App\Http\Controllers\ProductController::class, 'show']);
Route::post('/orders', [\App\Http\Controllers\OrderController::class, 'store']);

// ─── Routes protégées par Sanctum ────────────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {
    // Auth
    Route::get('/auth/me',      [AuthController::class, 'me']);
    Route::put('/auth/profile', [AuthController::class, 'updateProfile']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Dashboard
    Route::get('/dashboard/stats', [DashboardController::class, 'index']);

    // Ressources métier
    Route::apiResource('animals',               AnimalController::class);
    Route::apiResource('alimentations',          AlimentationController::class);
    Route::apiResource('information-variables',  InformationVariableController::class);
    Route::apiResource('soins',                  SoinController::class);
    Route::apiResource('users',                  UserController::class);
    Route::apiResource('aliments',               AlimentController::class);
    Route::apiResource('stock-movements',        StockMovementController::class);

    // Boutique & Images Accueil
    Route::apiResource('carousel-images',        \App\Http\Controllers\CarouselImageController::class);
    Route::apiResource('products',               \App\Http\Controllers\ProductController::class)->except(['index', 'show']);
    
    // Commandes (Lecture et Mise à jour du statut)
    Route::get('/orders',                        [\App\Http\Controllers\OrderController::class, 'index']);
    Route::get('/orders/{id}',                   [\App\Http\Controllers\OrderController::class, 'show']);
    Route::put('/orders/{id}/status',            [\App\Http\Controllers\OrderController::class, 'updateStatus']);
});
