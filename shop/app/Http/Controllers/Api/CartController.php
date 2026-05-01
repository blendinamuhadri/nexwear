<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Kthe shportën e përdoruesit
     */
    public function index(Request $request)
    {
        $items = CartItem::with('product.category')
            ->where('user_id', $request->user()->id)
            ->get();

        $total = $items->sum(fn($item) => $item->product->price * $item->quantity);

        return response()->json([
            'items' => $items,
            'total' => round($total, 2),
            'count' => $items->count(),
        ]);
    }

    /**
     * Shto produkt në shportë
     */
    public function add(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1',
        ]);

        $product = Product::findOrFail($request->product_id);

        if ($product->stock < $request->quantity) {
            return response()->json([
                'message' => 'Stoku i pamjaftueshëm.',
            ], 422);
        }

        $cartItem = CartItem::where('user_id', $request->user()->id)
            ->where('product_id', $request->product_id)
            ->first();

        if ($cartItem) {
            $cartItem->increment('quantity', $request->quantity);
        } else {
            CartItem::create([
                'user_id'    => $request->user()->id,
                'product_id' => $request->product_id,
                'quantity'   => $request->quantity,
            ]);
        }

        $count = CartItem::where('user_id', $request->user()->id)->count();

        return response()->json([
            'message' => 'Produkti u shtua në shportë.',
            'count'   => $count,
        ]);
    }

    /**
     * Përditëso sasinë
     */
    public function update(Request $request, $productId)
    {
        $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $cartItem = CartItem::where('user_id', $request->user()->id)
            ->where('product_id', $productId)
            ->firstOrFail();

        $cartItem->update(['quantity' => $request->quantity]);

        return response()->json(['message' => 'Shporta u përditësua.']);
    }

    /**
     * Hiq produkt nga shporta
     */
    public function remove(Request $request, $productId)
    {
        CartItem::where('user_id', $request->user()->id)
            ->where('product_id', $productId)
            ->delete();

        return response()->json(['message' => 'Produkti u hoq nga shporta.']);
    }

    /**
     * Zbraz shportën
     */
    public function clear(Request $request)
    {
        CartItem::where('user_id', $request->user()->id)->delete();

        return response()->json(['message' => 'Shporta u zbraz.']);
    }
}