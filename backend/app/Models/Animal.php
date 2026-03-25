<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Animal extends Model
{
    protected $fillable = [
        'numero_identification',
        'nom',
        'race',
        'age',
        'sexe',
        'nombre',
        'statut',
        'nombre_restant',
        'slug',
    ];

    public function getRouteKeyName()
    {
        return 'slug';
    }

    public function users()
    {
        return $this->belongsToMany(User::class);
    }

    public function alimentations()
    {
        return $this->hasMany(Alimentation::class);
    }

    public function informationVariables()
    {
        return $this->hasMany(InformationVariable::class);
    }

    public function soins()
    {
        return $this->hasMany(Soin::class);
    }
}
