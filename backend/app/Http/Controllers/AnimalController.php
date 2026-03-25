<?php

namespace App\Http\Controllers;

use App\Models\Animal;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class AnimalController extends Controller
{
    public function index()
    {
        return response()->json(Animal::with(['users', 'alimentations', 'informationVariables', 'soins'])->get());
    }

    public function create()
    {
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'numero_identification' => 'required|string|unique:animals',
            'nom' => 'nullable|string',
            'race' => 'nullable|string',
            'age' => 'nullable|integer',
            'sexe' => 'nullable|string',
            'nombre' => 'nullable|integer|min:0',
            'statut' => ['nullable', Rule::in(['vendus', 'mort', 'vivant', 'malade'])],
            'nombre_restant' => 'nullable|integer|min:0',
        ]);
        if (isset($validated['nombre']) && !isset($validated['nombre_restant'])) {
            $validated['nombre_restant'] = $validated['nombre'];
        }

        $validated['slug'] = Str::slug($validated['numero_identification'] ?? 'animal') . '-' . Str::random(5);
        $animal = Animal::create($validated);
        return response()->json($animal, 201);
    }

    public function show(Animal $animal)
    {
        return response()->json($animal->load(['users', 'alimentations', 'informationVariables', 'soins']));
    }

    public function edit(Animal $animal)
    {
    }

    public function update(Request $request, Animal $animal)
    {
        $validated = $request->validate([
            'numero_identification' => 'sometimes|string|unique:animals,numero_identification,' . $animal->id,
            'nom' => 'nullable|string',
            'race' => 'nullable|string',
            'age' => 'nullable|integer',
            'sexe' => 'nullable|string',
            'nombre' => 'nullable|integer|min:0',
            'statut' => ['nullable', Rule::in(['vendus', 'mort', 'vivant', 'malade'])],
            'nombre_restant' => 'nullable|integer|min:0',
        ]);
        if (isset($validated['numero_identification'])) {
            $validated['slug'] = Str::slug($validated['numero_identification']) . '-' . Str::random(5);
        }
        $animal->update($validated);
        return response()->json($animal);
    }

    public function destroy(Animal $animal)
    {
        $animal->delete();
        return response()->json(null, 204);
    }
}
