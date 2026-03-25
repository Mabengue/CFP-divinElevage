<?php

namespace App\Http\Controllers;

use App\Models\InformationVariable;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class InformationVariableController extends Controller
{
    public function index()
    {
        return response()->json(InformationVariable::with('animal')->get());
    }

    public function create()
    {
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'animal_id' => 'required|exists:animals,id',
            'date' => 'required|date',
            'poids' => 'nullable|numeric',
            'etats_sante' => 'nullable|string',
            'plus_infos' => 'nullable|string',
        ]);
        $validated['slug'] = 'suivi-' . Str::random(8);
        $informationVariable = InformationVariable::create($validated);
        return response()->json($informationVariable, 201);
    }

    public function show(InformationVariable $informationVariable)
    {
        return response()->json($informationVariable->load('animal'));
    }

    public function edit(InformationVariable $informationVariable)
    {
    }

    public function update(Request $request, InformationVariable $informationVariable)
    {
        $validated = $request->validate([
            'animal_id' => 'sometimes|exists:animals,id',
            'date' => 'sometimes|date',
            'poids' => 'nullable|numeric',
            'etats_sante' => 'nullable|string',
            'plus_infos' => 'nullable|string',
        ]);
        $informationVariable->update($validated);
        return response()->json($informationVariable);
    }

    public function destroy(InformationVariable $informationVariable)
    {
        $informationVariable->delete();
        return response()->json(null, 204);
    }
}
