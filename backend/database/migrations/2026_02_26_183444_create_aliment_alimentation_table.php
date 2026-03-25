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
        Schema::create('aliment_alimentation', function (Blueprint $table) {
            $table->id();
            $table->foreignId('aliment_id')->constrained()->onDelete('cascade');
            $table->foreignId('alimentation_id')->constrained('alimentations')->onDelete('cascade');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('aliment_alimentation');
    }
};
