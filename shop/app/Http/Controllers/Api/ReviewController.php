<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    /**
     * Kthe reviews për një produkt
     */
    public function index($productId)
    {
        $reviews = Review::with('user:id,name')
            ->where('product_id', $productId)
            ->latest()
            ->get();

        $avgRating = $reviews->avg('rating');

        return response()->json([
            'reviews'    => $reviews,
            'avg_rating' => round($avgRating, 1),
            'count'      => $reviews->count(),
        ]);
    }

    /**
     * Shto review
     */
    public function store(Request $request, $productId)
    {
        $request->validate([
            'rating'  => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:500',
        ]);

        $existing = Review::where('user_id', $request->user()->id)
            ->where('product_id', $productId)
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'Keni vlerësuar tashmë këtë produkt.'
            ], 422);
        }

        $review = Review::create([
            'user_id'    => $request->user()->id,
            'product_id' => $productId,
            'rating'     => $request->rating,
            'comment'    => $request->comment,
        ]);

        return response()->json($review->load('user:id,name'), 201);
    }

    /**
     * Fshi review
     */
    public function destroy(Request $request, $productId)
    {
        $review = Review::where('user_id', $request->user()->id)
            ->where('product_id', $productId)
            ->firstOrFail();

        $review->delete();

        return response()->json(['message' => 'Review u fshi.']);
    }
}