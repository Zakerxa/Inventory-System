<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class OrderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $orders = $request->user()->orders()->with('items.product')->latest()->get();
        return response()->json($orders, 200);
    }

    public function store(Request $request)
    {
        // Validation
        $request->validate([
            'items' => 'required|array',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        session_write_close();

        // Transactional Order Creation with Stock Management    
        return DB::transaction(function () use ($request) {
            try {

                $totalPrice = 0;
                $orderItemsData = [];
            
                foreach ($request->items as $item) {
                    // Solve the race condition by locking
                    $product = Product::where('id', $item['product_id'])
                        ->lockForUpdate()
                        ->firstOrFail();

                    if ($product->stock < $item['quantity']) {
                        throw new \Exception("Product '{$product->name}' is out of stock.");
                    }

                    $subtotal = $product->price * $item['quantity'];
                    $totalPrice += $subtotal;

                    $orderItemsData[] = [
                        'product_id' => $product->id,
                        'quantity' => $item['quantity'],
                        'price' => $product->price,
                        'subtotal' => $subtotal,
                    ];

                    $product->decrement('stock', $item['quantity']);
                }

                $order = Order::create([
                    'order_number' => 'ORD-' . strtoupper(Str::random(10)),
                    'user_id' => auth()->id(),
                    'total_price' => $totalPrice,
                    'status' => 'completed',
                ]);

                //  ( For Performance Reason ) Order Item တွေကို Bulk Insert လုပ်မယ်
                $order->items()->createMany($orderItemsData);

                return response()->json([
                    'message' => 'Order placed successfully',
                    'order' => $order->load('items')
                ], 201);

            } catch (\Exception $e) {
                return response()->json(['error' => $e->getMessage()], 400);
            }
        });
    }
}
