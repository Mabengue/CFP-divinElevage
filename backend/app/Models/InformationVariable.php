<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InformationVariable extends Model
{
    protected $fillable = [
        'animal_id',
        'date',
        'poids',
        'etats_sante',
        'plus_infos',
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
}
