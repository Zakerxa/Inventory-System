<?php

use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

// Protected Route
Route::group(['middleware' => ['auth:sanctum']], function () {
    Route::get('user', [AuthController::class, 'index']);
    Route::get('/products', [ProductController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('user/logout', [AuthController::class, 'logout']);

    Route::get('v1/session', function () {
        return response()->json(['device' => session()->get('device'), 'all' => session()->all()]);
    });
});

Route::post('user/register', [AuthController::class, 'register']);
Route::post('user/login', [AuthController::class, 'login'])->name('login');


// Protected CSRF Route
Route::group(['middleware' => ['web']], function () {
    Route::get('/v1/zakerxa', function (Request $request) {
        return response()->json($request->session()->get('_token'));
    });
});
