<?php

namespace App\Http\Controllers;

use App\Models\StockMovement;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class StockMovementController extends Controller
{
    public function index()
    {
        return response()->json(StockMovement::with('aliments')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'date_mouvement' => 'required|date',
            'statut' => 'nullable|string',
            'quantite' => 'required|numeric',
            'qte_after_mouvement' => 'required|numeric',
            'type' => 'required|in:entre,sorti,ajustement',
            'raison' => 'nullable|string',
            'aliment_ids' => 'sometimes|array',
            'aliment_ids.*' => 'exists:aliments,id',
        ]);

        $validated['slug'] = Str::slug($validated['type'] . '-' . $validated['date_mouvement']) . '-' . Str::random(5);
        $movement = StockMovement::create($validated);

        if (isset($validated['aliment_ids'])) {
            $movement->aliments()->sync($validated['aliment_ids']);
        }

        return response()->json($movement->load('aliments'), 201);
    }

    public function show(StockMovement $stockMovement)
    {
        return response()->json($stockMovement->load('aliments'));
    }

    public function update(Request $request, StockMovement $stockMovement)
    {
        $validated = $request->validate([
            'date_mouvement' => 'sometimes|date',
            'statut' => 'nullable|string',
            'quantite' => 'sometimes|numeric',
            'qte_after_mouvement' => 'sometimes|numeric',
            'type' => 'sometimes|in:entre,sorti,ajustement',
            'raison' => 'nullable|string',
            'aliment_ids' => 'sometimes|array',
            'aliment_ids.*' => 'exists:aliments,id',
        ]);

        if (isset($validated['type']) || isset($validated['date_mouvement'])) {
            $type = $validated['type'] ?? $stockMovement->type;
            $date = $validated['date_mouvement'] ?? $stockMovement->date_mouvement;
            $validated['slug'] = Str::slug($type . '-' . $date) . '-' . Str::random(5);
        }

        $stockMovement->update($validated);

        if (isset($validated['aliment_ids'])) {
            $stockMovement->aliments()->sync($validated['aliment_ids']);
        }

        return response()->json($stockMovement->load('aliments'));
    }

    public function destroy(StockMovement $stockMovement)
    {
        $stockMovement->delete();
        return response()->json(null, 204);
    }
}
