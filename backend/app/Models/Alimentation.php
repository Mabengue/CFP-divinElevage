<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Alimentation extends Model
{
    protected $fillable = [
        'animal_id',
        'date_distribution',
        'type_nourriture',
        'quantite',
        'slug',
    ];

    public function getRouteKeyName()
    {
        return 'slug';
    }

    public function animal()
    {
        return $this->belongsTo(Animal::class);
    }

    public function aliments()
    {
        return $this->belongsToMany(Aliment::class);
    }
}
