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
        Schema::create('stock_movements', function (Blueprint $table) {
            $table->id();
            $table->dateTime('date_mouvement');
            $table->string('statut')->nullable();
            $table->decimal('quantite', 10, 2);
            $table->decimal('qte_after_mouvement', 10, 2);
            $table->enum('type', ['entre', 'sorti', 'ajustement']);
            $table->text('raison')->nullable();
            $table->string('slug')->unique();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stock_movements');
    }
};
