<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Aliment extends Model
{
    protected $fillable = [
        'nom',
        'date_peremption',
        'fournisseur',
        'prix_unit',
        'unite',
        'min_stock',
        'slug',
    ];

    public function getRouteKeyName()
    {
        return 'slug';
    }

    public function alimentations()
    {
        return $this->belongsToMany(Alimentation::class);
    }

    public function stockMovements()
    {
        return $this->belongsToMany(StockMovement::class, 'aliment_stock_movement');
    }
}
