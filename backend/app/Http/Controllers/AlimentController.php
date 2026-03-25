<?php

namespace App\Http\Controllers;

use App\Models\Aliment;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class AlimentController extends Controller
{
    public function index()
    {
        return response()->json(Aliment::with(['alimentations', 'stockMovements'])->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'date_peremption' => 'nullable|date',
            'fournisseur' => 'nullable|string',
            'prix_unit' => 'nullable|numeric',
            'unite' => 'nullable|string',
            'min_stock' => 'nullable|numeric',
        ]);

        $validated['slug'] = Str::slug($validated['nom']) . '-' . Str::random(5);
        $aliment = Aliment::create($validated);

        return response()->json($aliment, 201);
    }

    public function show(Aliment $aliment)
    {
        return response()->json($aliment->load(['alimentations', 'stockMovements']));
    }

    public function update(Request $request, Aliment $aliment)
    {
        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255',
            'date_peremption' => 'nullable|date',
            'fournisseur' => 'nullable|string',
            'prix_unit' => 'nullable|numeric',
            'unite' => 'nullable|string',
            'min_stock' => 'nullable|numeric',
        ]);

        if (isset($validated['nom'])) {
            $validated['slug'] = Str::slug($validated['nom']) . '-' . Str::random(5);
        }

        $aliment->update($validated);
        return response()->json($aliment);
    }

    public function destroy(Aliment $aliment)
    {
        $aliment->delete();
        return response()->json(null, 204);
    }
}
