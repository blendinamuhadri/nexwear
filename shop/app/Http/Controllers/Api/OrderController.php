<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * Kthe porositë e përdoruesit
     */
    public function index(Request $request)
    {
        $orders = Order::with('items.product')
            ->where('user_id', $request->user()->id)
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json($orders);
    }

    /**
     * Kthe detajet e një porosie
     */
    public function show(Request $request, $id)
    {
        $order = Order::with('items.product')
            ->where('user_id', $request->user()->id)
            ->findOrFail($id);

        return response()->json($order);
    }

    /**
     * Krijo porosi të re nga shporta
     */
    public function store(Request $request)
{
    $request->validate([
        'address' => 'required|string|max:255',
        'city'    => 'required|string|max:100',
        'phone'   => 'required|string|max:20',
    ]);

    $cartItems = \App\Models\CartItem::with('product')
        ->where('user_id', $request->user()->id)
        ->get();

    if ($cartItems->isEmpty()) {
        return response()->json(['message' => 'Shporta është bosh.'], 422);
    }

    DB::beginTransaction();

    try {
        $total = 0;
        $items = [];

        foreach ($cartItems as $cartItem) {
            $product = Product::lockForUpdate()->findOrFail($cartItem->product_id);

            if ($product->stock < $cartItem->quantity) {
                DB::rollBack();
                return response()->json([
                    'message' => "Stoku i pamjaftueshëm për {$product->name}.",
                ], 422);
            }

            $subtotal = $product->price * $cartItem->quantity;
            $total   += $subtotal;

            $items[] = [
                'product_id' => $cartItem->product_id,
                'quantity'   => $cartItem->quantity,
                'price'      => $product->price,
            ];

            $product->decrement('stock', $cartItem->quantity);
        }

        $order = Order::create([
            'user_id' => $request->user()->id,
            'total'   => round($total, 2),
            'status'  => 'pending',
            'address' => $request->address,
            'city'    => $request->city,
            'phone'   => $request->phone,
        ]);

        foreach ($items as $item) {
            OrderItem::create([
                'order_id'   => $order->id,
                'product_id' => $item['product_id'],
                'quantity'   => $item['quantity'],
                'price'      => $item['price'],
            ]);
        }

        \App\Models\CartItem::where('user_id', $request->user()->id)->delete();

        DB::commit();

        return response()->json($order->load('items.product'), 201);

    } catch (\Exception $e) {
        DB::rollBack();
        return response()->json(['message' => 'Ndodhi një gabim. Provo përsëri.'], 500);
    }
}
    /**
     * Anulo porosi
     */
    public function cancel(Request $request, $id)
    {
        $order = Order::where('user_id', $request->user()->id)
            ->findOrFail($id);

        if ($order->status !== 'pending') {
            return response()->json([
                'message' => 'Vetëm porositë pending mund të anulohen.',
            ], 422);
        }

        foreach ($order->items as $item) {
            $item->product->increment('stock', $item->quantity);
        }

        $order->update(['status' => 'cancelled']);

        return response()->json(['message' => 'Porosia u anulua.']);
    }
}
