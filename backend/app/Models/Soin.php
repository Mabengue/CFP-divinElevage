<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Soin extends Model
{
    protected $fillable = [
        'animal_id',
        'date_soins',
        'type_soins',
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
