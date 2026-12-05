<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use MercadoPago\Client\Payment\PaymentClient;
use MercadoPago\Client\Preference\PreferenceClient;
use MercadoPago\MercadoPagoConfig;

class CheckoutController extends Controller
{

    public function checkout(Request $request)
    {
        $cart = session('cart', []);

        abort_if(empty($cart), 400, 'Carrito vacío');

        MercadoPagoConfig::setAccessToken(config('services.mercadopago.token'));

        $items = [];
        foreach ($cart as $item) {
            $items[] = [
                'title' => $item['nombre'],
                'quantity' => $item['quantity'],
                'unit_price' => (float) $item['precio'],
            ];
        }


        $client = new PreferenceClient();

        $preference = $client->create([
            'items' => $items,
            'external_reference' => json_encode([
                'cart' => array_values($cart),
                'user_id' => auth()->id(),
            ]),
            'notification_url' => config('app.url') . '/webhook/mercadopago',
            'back_urls' => [
                'success' => route('checkout.success'),
                'failure' => route('cart.index'),
            ],
            'auto_return' => 'approved',
        ]);

        return inertia('Checkout/Index', [
            'preferenceId' => $preference->id,
            'mpPublicKey' => config('services.mercadopago.public_key'),
        ]);
    }
    public function success(Request $request)
    {
        $paymentId = $request->query('payment_id');

        if (!$paymentId) {
            return redirect()->route('cart.index')
                ->with('error', 'No se pudo verificar el pago.');
        }

        MercadoPagoConfig::setAccessToken(
            config('services.mercadopago.token')
        );

        $payment = (new PaymentClient())->get($paymentId);

        // Verificar que el pago esté aprobado
        if ($payment->status !== 'approved') {
            return redirect()->route('cart.index')
                ->with('error', 'El pago todavía no está aprobado.');
        }

        // Verificar que el pago pertenezca al usuario
        $reference = json_decode(
            $payment->external_reference,
            true
        );

        if (($reference['user_id'] ?? null) != auth()->id()) {
            abort(403);
        }

        // Limpiar carrito
        session()->forget('cart');

        return redirect()->route('orders.index')
            ->with('success', '¡Compra realizada correctamente!');
    }
}