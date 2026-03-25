<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('aliments', function (Blueprint $table) {
            $table->id();
            $table->string('nom');
            $table->date('date_peremption')->nullable();
            $table->string('fournisseur')->nullable();
            $table->decimal('prix_unit', 10, 2)->nullable();
            $table->string('unite')->default('kg');
            $table->decimal('min_stock', 10, 2)->default(0);
            $table->string('slug')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aliments');
    }
};
