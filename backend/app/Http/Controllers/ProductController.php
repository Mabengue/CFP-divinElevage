<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Product;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index()
    {
        return response()->json(Product::orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'price' => 'nullable|numeric|min:0',
            'tag' => 'nullable|string|max:255',
            'desc' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120'
        ]);

        $data = $request->only(['title', 'category', 'price', 'tag', 'desc']);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $data['img_path'] = Storage::url($path);
        }

        $product = Product::create($data);

        return response()->json($product, 201);
    }

    public function update(Request $request, $id)
    {
        // Try id or slug
        $product = Product::where('id', $id)->orWhere('slug', $id)->firstOrFail();

        $request->validate([
            'title' => 'required|string|max:255',
            'category' => 'nullable|string|max:255',
            'price' => 'nullable|numeric|min:0',
            'tag' => 'nullable|string|max:255',
            'desc' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:5120'
        ]);

        $data = $request->only(['title', 'category', 'price', 'tag', 'desc']);

        if ($request->hasFile('image')) {
            if ($product->img_path) {
                Storage::disk('public')->delete(str_replace('/storage/', '', $product->img_path));
            }
            $path = $request->file('image')->store('products', 'public');
            $data['img_path'] = Storage::url($path);
        }

        $product->update($data);

        return response()->json($product);
    }

    public function destroy($id)
    {
        $product = Product::where('id', $id)->orWhere('slug', $id)->firstOrFail();
        
        if ($product->img_path) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $product->img_path));
        }

        $product->delete();

        return response()->json(['message' => 'Product deleted successfully']);
    }
}
