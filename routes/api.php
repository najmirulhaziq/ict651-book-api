<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BookController;
use App\Http\Controllers\AuthController;  // add this line 
use App\Http\Controllers\GoogleBooksController;
// Add this line with your other BookController routes
Route::get('/books/{id}/details', [BookController::class, 'showWithReviews']);

// --- Public Routes --- 
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
// --- Protected Routes (Require Token) --- 
Route::group(['middleware' => ['auth:sanctum']], function () {
    Route::get('/books', [BookController::class, 'index']);
    Route::post('/books', [BookController::class, 'store']);
    Route::get('/books/search', [GoogleBooksController::class, 'search']);
    Route::get('/books/{id}', [BookController::class, 'show']);
    Route::put('/books/{id}', [BookController::class, 'update']);
    Route::delete('/books/{id}', [BookController::class, 'destroy']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
