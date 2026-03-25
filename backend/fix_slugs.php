<?php

require __DIR__.'/vendor/autoload.php';
$app = require_once __DIR__.'/bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

use App\Models\User;
use App\Models\Animal;
use App\Models\Alimentation;
use App\Models\InformationVariable;
use App\Models\Soin;
use Illuminate\Support\Str;

$models = [
    User::class,
    Animal::class,
    Alimentation::class,
    InformationVariable::class,
    Soin::class
];

foreach ($models as $model) {
    $items = $model::whereNull('slug')->get();
    foreach ($items as $item) {
        $base = $item->name ?? $item->numero_identification ?? class_basename($model);
        $item->slug = Str::slug($base) . '-' . Str::random(5);
        $item->save();
        echo "Updated slug for " . class_basename($model) . " ID: " . $item->id . "\n";
    }
}

echo "Done fixing slugs.\n";
