<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Wishlist;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    /**
     * Kthe wishlist-in e përdoruesit
     */
    public function index(Request $request)
    {
        $wishlist = Wishlist::with('product.category')
            ->where('user_id', $request->user()->id)
            ->get();

        return response()->json($wishlist);
    }

    /**
     * Shto/Hiq nga wishlist (toggle)
     */
    public function toggle(Request $request, $productId)
    {
        $existing = Wishlist::where('user_id', $request->user()->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            $existing->delete();
            return response()->json(['wishlisted' => false, 'message' => 'U hoq nga wishlist.']);
        }

        Wishlist::create([
            'user_id'    => $request->user()->id,
            'product_id' => $productId,
        ]);

        return response()->json(['wishlisted' => true, 'message' => 'U shtua në wishlist.']);
    }

    /**
     * Kontrollo nëse produkti është në wishlist
     */
    public function check(Request $request, $productId)
    {
        $exists = Wishlist::where('user_id', $request->user()->id)
            ->where('product_id', $productId)
            ->exists();

        return response()->json(['wishlisted' => $exists]);
    }
}
