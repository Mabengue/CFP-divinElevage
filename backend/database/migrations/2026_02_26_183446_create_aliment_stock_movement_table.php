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
        Schema::create('aliment_stock_movement', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aliment_id')->constrained()->onDelete('cascade');
            $table->foreignId('stock_movement_id')->constrained('stock_movements')->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aliment_stock_movement');
    }
};
