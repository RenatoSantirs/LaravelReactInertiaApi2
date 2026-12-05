<?php

use App\Http\Controllers\Admin\OrderReturnApprovalController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CheckoutController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\FoodController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\OrderItemReturnController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StoreController;
use App\Http\Controllers\StreamController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\WebhookController;
use App\Models\OrderItemReturn;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Rutas públicas / Tienda / Webhook
|--------------------------------------------------------------------------
*/
Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::get('/inicio', [StoreController::class, 'index'])
    ->name('store.index');

Route::get('/store/products/{product}', [StoreController::class, 'show'])
    ->name('store.show');

// Webhook de Mercado Pago (sin auth porque lo llama Mercado Pago externamente)
Route::post('/webhook/mercadopago', [WebhookController::class, 'webhook'])
    ->name('webhook.mercadopago');

/*
|--------------------------------------------------------------------------
| Rutas de usuario normal (Inicio, Contactos, Alimentos, Streams, Carrito, Mis Compras)
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('contacts', ContactController::class);
    Route::resource('foods', FoodController::class);
    Route::resource('streams', StreamController::class);

    // Carrito
    Route::get('/cart', [CartController::class, 'index'])->name('cart.index');
    Route::post('/cart', [CartController::class, 'store'])->name('cart.store');
    Route::delete('/cart/{product}', [CartController::class, 'destroy'])->name('cart.destroy');

    // Pagos y Checkout
    Route::post('/products/{product}/pay', [PaymentController::class, 'createPreference'])
        ->name('products.pay');
    Route::get('/checkout', [CheckoutController::class, 'checkout'])
        ->name('checkout');
    Route::get('/checkout/success', [CheckoutController::class, 'success'])
        ->name('checkout.success');

    // Mis compras y solicitud de devolución del usuario
    Route::get('/mis-compras', [OrderController::class, 'misCompras'])
        ->name('orders.mis-compras');
    Route::get('/mis-compras/{order}', [OrderController::class, 'show'])
        ->name('orders.mis-compras.show');
    Route::post('/order-items/{item}/return', [OrderItemReturnController::class, 'store'])
        ->name('order-items.return');
});

/*
|--------------------------------------------------------------------------
| Rutas exclusivas de ADMINISTRADOR
|--------------------------------------------------------------------------
*/
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::resource('users', UserController::class);
    Route::resource('products', ProductController::class);

    Route::get('/orders', [OrderController::class, 'index'])
        ->name('orders.index');
    Route::get('/orders/{order}', [OrderController::class, 'show'])
        ->name('orders.show');

    Route::get('/returns', function () {
        return inertia('Returns/Index', [
            'returns' => OrderItemReturn::with([
                'orderItem',
                'orderItem.product',
                'orderItem.order',
                'user',
            ])->latest()->get(),
        ]);
    })->name('returns.index');

    Route::post('/admin/returns/{return}/approve', [OrderReturnApprovalController::class, 'approve'])
        ->name('admin.returns.approve');
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';