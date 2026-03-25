<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockMovement extends Model
{
    protected $fillable = [
        'date_mouvement',
        'statut',
        'quantite',
        'qte_after_mouvement',
        'type',
        'raison',
        'slug',
    ];

    public function getRouteKeyName()
    {
        return 'slug';
    }

    public function aliments()
    {
        return $this->belongsToMany(Aliment::class, 'aliment_stock_movement');
    }
}
