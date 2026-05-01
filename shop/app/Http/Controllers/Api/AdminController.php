<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AdminController extends Controller
{
    /**
     * Dashboard statistikat
     */
    public function dashboard()
    {
        return response()->json([
            'total_users'    => User::count(),
            'total_products' => Product::count(),
            'total_orders'   => Order::count(),
            'total_revenue'  => Order::where('status', '!=', 'cancelled')->sum('total'),
            'recent_orders'  => Order::with('user')->latest()->take(5)->get(),
            'low_stock'      => Product::where('stock', '<', 5)->get(),
        ]);
    }

    /**
     * Të gjithë users
     */
    public function users()
    {
        $users = User::withCount('orders')->latest()->paginate(15);
        return response()->json($users);
    }

    /**
     * Të gjitha porositë
     */
    public function orders()
    {
        $orders = Order::with('user', 'items.product')
            ->latest()
            ->paginate(15);
        return response()->json($orders);
    }

    /**
     * Ndrysho statusin e porosisë
     */
    public function updateOrderStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:pending,processing,completed,cancelled'
        ]);

        $order = Order::findOrFail($id);
        $order->update(['status' => $request->status]);

        return response()->json($order);
    }

    /**
     * Krijo produkt të ri
     */
    public function storeProduct(Request $request)
    {
        $request->validate([
            'name'        => 'required|string|max:255',
            'category_id' => 'required|exists:categories,id',
            'price'       => 'required|numeric|min:0',
            'stock'       => 'required|integer|min:0',
            'description' => 'nullable|string',
            'image'       => 'nullable|string',
        ]);

        $product = Product::create([
            'name'        => $request->name,
            'slug'        => Str::slug($request->name) . '-' . time(),
            'category_id' => $request->category_id,
            'price'       => $request->price,
            'stock'       => $request->stock,
            'description' => $request->description,
            'image'       => $request->image,
            'is_active'   => true,
        ]);

        return response()->json($product->load('category'), 201);
    }

    /**
     * Përditëso produkt
     */
    public function updateProduct(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $request->validate([
            'name'        => 'sometimes|string|max:255',
            'price'       => 'sometimes|numeric|min:0',
            'stock'       => 'sometimes|integer|min:0',
            'description' => 'nullable|string',
            'is_active'   => 'sometimes|boolean',
        ]);

        $product->update($request->all());

        return response()->json($product->load('category'));
    }

    /**
     * Fshi produkt
     */
    public function deleteProduct($id)
    {
        $product = Product::findOrFail($id);
        $product->delete();
        return response()->json(['message' => 'Produkti u fshi.']);
    }
}
