<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Support\Str;

class UserController extends Controller
{
    public function index()
    {
        return response()->json(User::with('animals')->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'phone' => 'nullable|string',
            'cni' => 'nullable|string',
            'role' => ['required', Rule::in(['admin', 'employe', 'veterinaire', 'user'])],
            'poste' => 'nullable|string',
            'salaire' => 'nullable|numeric',
            'specialite' => 'nullable|string',
            'details' => 'nullable|string',
        ]);

        $validated['password'] = Hash::make($validated['password']);
        $validated['slug'] = Str::slug($validated['name']) . '-' . Str::random(5);
        $user = User::create($validated);

        return response()->json($user, 201);
    }

    public function show(User $user)
    {
        return response()->json($user->load('animals'));
    }

    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'email' => ['sometimes', 'string', 'email', 'max:255', Rule::unique('users')->ignore($user->id)],
            'password' => 'sometimes|string|min:8',
            'phone' => 'nullable|string',
            'cni' => 'nullable|string',
            'role' => ['sometimes', Rule::in(['admin', 'employe', 'veterinaire', 'user'])],
            'poste' => 'nullable|string',
            'salaire' => 'nullable|numeric',
            'specialite' => 'nullable|string',
            'details' => 'nullable|string',
        ]);

        if (isset($validated['password'])) {
            $validated['password'] = Hash::make($validated['password']);
        }
        
        if (isset($validated['name'])) {
            $validated['slug'] = Str::slug($validated['name']) . '-' . Str::random(5);
        }

        $user->update($validated);

        return response()->json($user);
    }

    public function destroy(User $user)
    {
        $user->delete();

        return response()->json(null, 204);
    }
}
