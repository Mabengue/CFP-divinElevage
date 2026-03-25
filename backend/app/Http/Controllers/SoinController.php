<?php

namespace App\Http\Controllers;

use App\Models\Soin;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class SoinController extends Controller
{
    public function index()
    {
        return response()->json(Soin::with('animal')->get());
    }

    public function create()
    {
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'animal_id' => 'required|exists:animals,id',
            'date_soins' => 'required|date',
            'type_soins' => 'required|string',
        ]);
        $validated['slug'] = 'soin-' . Str::random(8);
        $soin = Soin::create($validated);
        return response()->json($soin, 201);
    }

    public function show(Soin $soin)
    {
        return response()->json($soin->load('animal'));
    }

    public function edit(Soin $soin)
    {
    }

    public function update(Request $request, Soin $soin)
    {
        $validated = $request->validate([
            'animal_id' => 'sometimes|exists:animals,id',
            'date_soins' => 'sometimes|date',
            'type_soins' => 'sometimes|string',
        ]);
        $soin->update($validated);
        return response()->json($soin);
    }

    public function destroy(Soin $soin)
    {
        $soin->delete();
        return response()->json(null, 204);
    }
}
