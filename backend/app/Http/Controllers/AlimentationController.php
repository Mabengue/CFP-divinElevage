<?php

namespace App\Http\Controllers;

use App\Models\Alimentation;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AlimentationController extends Controller
{
    public function index()
    {
        return response()->json(Alimentation::with('animal')->get());
    }

    public function create()
    {
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'animal_id' => 'required|exists:animals,id',
            'date_distribution' => 'required|date',
            'type_nourriture' => 'required|string',
            'quantite' => 'required|string',
        ]);
        $validated['slug'] = 'alimentation-' . Str::random(8);
        $alimentation = Alimentation::create($validated);
        return response()->json($alimentation, 201);
    }

    public function show(Alimentation $alimentation)
    {
        return response()->json($alimentation->load('animal'));
    }

    public function edit(Alimentation $alimentation)
    {
    }

    public function update(Request $request, Alimentation $alimentation)
    {
        $validated = $request->validate([
            'animal_id' => 'sometimes|exists:animals,id',
            'date_distribution' => 'sometimes|date',
            'type_nourriture' => 'sometimes|string',
            'quantite' => 'sometimes|string',
        ]);
        $alimentation->update($validated);
        return response()->json($alimentation);
    }

    public function destroy(Alimentation $alimentation)
    {
        $alimentation->delete();
        return response()->json(null, 204);
    }
}
