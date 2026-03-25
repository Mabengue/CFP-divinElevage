<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Animal;
use App\Models\User;
use App\Models\Aliment;
use App\Models\StockMovement;
use App\Models\Soin;
use App\Models\InformationVariable;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index()
    {
        try {
            // Totals
            $totalAnimals = Animal::count();
            $totalStaff = User::where('role', '!=', 'en-attente')->count();
            $totalAliments = Aliment::count();

            // Recent Activity (Merging last items from various tables)
            $activities = [];

            // Last Animals
            $lastAnimals = Animal::latest()->take(2)->get();
            foreach ($lastAnimals as $animal) {
                $activities[] = [
                    'time' => $animal->created_at ? $animal->created_at->diffForHumans() : 'Date inconnue',
                    'text' => "Nouvel animal : {$animal->nom} ({$animal->numero_identification}) ajouté.",
                    'type' => 'animal'
                ];
            }

            // Last Stock Movements
            $lastMovements = StockMovement::with('aliments')->latest()->take(2)->get();
            foreach ($lastMovements as $mov) {
                $aliments = $mov->aliments->pluck('nom')->join(', ');
                $activities[] = [
                    'time' => $mov->created_at ? $mov->created_at->diffForHumans() : 'Date inconnue',
                    'text' => "Mouvement de stock ({$mov->type}) : {$mov->quantite} unités pour {$aliments}.",
                    'type' => 'stock'
                ];
            }

            // Health Tracking (Detailed list for a table)
            $healthTracking = InformationVariable::with('animal')->latest()->take(5)->get();

            // Stats enhancements
            $avgWeight = InformationVariable::avg('poids');

            return response()->json([
                'stats' => [
                    'total_animals' => $totalAnimals,
                    'total_staff' => $totalStaff,
                    'total_aliments' => $totalAliments,
                    'avg_weight' => round($avgWeight, 1),
                    'productivity' => '85%', 
                ],
                'recent_activities' => array_slice($activities, 0, 5),
                'health_tracking' => $healthTracking
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ], 500);
        }
    }
}
