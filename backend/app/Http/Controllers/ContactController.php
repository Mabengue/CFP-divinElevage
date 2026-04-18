<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use App\Mail\ContactMessage;

class ContactController extends Controller
{
    public function send(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:255',
            'message' => 'required|string',
        ]);

        try {
            Mail::to('mabenguejunior@gmail.com')->send(new ContactMessage($validated));
            return response()->json(['message' => 'Votre message a bien été envoyé !'], 200);
        } catch (\Exception $e) {
            \Log::error('Erreur lors de l\'envoi de l\'email : ' . $e->getMessage());
            return response()->json(['message' => 'Une erreur est survenue lors de l\'envoi. Si le problème persiste, veuillez nous contacter directement par email.'], 500);
        }
    }
}
