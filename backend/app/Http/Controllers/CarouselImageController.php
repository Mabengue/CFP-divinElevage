<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\CarouselImage;
use Illuminate\Support\Facades\Storage;

class CarouselImageController extends Controller
{
    public function index()
    {
        return response()->json(CarouselImage::orderBy('created_at', 'desc')->get());
    }

    public function active()
    {
        return response()->json(CarouselImage::where('is_active', true)->orderBy('created_at', 'desc')->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'nullable|string|max:255',
            'image' => 'required|image|mimes:jpeg,png,jpg,gif|max:5120',
            'is_active' => 'boolean'
        ]);

        $path = $request->file('image')->store('carousel_images', 'public');

        $image = CarouselImage::create([
            'title' => $request->title,
            'image_path' => Storage::url($path),
            'is_active' => $request->input('is_active', true),
        ]);

        return response()->json($image, 201);
    }

    public function update(Request $request, $id)
    {
        $image = CarouselImage::findOrFail($id);

        $request->validate([
            'title' => 'nullable|string|max:255',
            'is_active' => 'boolean'
        ]);

        $image->update([
            'title' => $request->title,
            'is_active' => $request->has('is_active') ? $request->is_active : $image->is_active,
        ]);

        return response()->json($image);
    }

    public function destroy($id)   {
        $image = CarouselImage::findOrFail($id);
        
        $path = str_replace('/storage/', '', $image->image_path);
        Storage::disk('public')->delete($path);

        $image->delete();

        return response()->json(['message' => 'Image deleted successfully']);
    }
}
