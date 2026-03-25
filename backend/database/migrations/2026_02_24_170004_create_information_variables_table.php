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
        Schema::create('information_variables', function (Blueprint $table) {
            $table->id();
            $table->date('date');
            $table->float('poids')->nullable();
            $table->string('etats_sante')->nullable();
            $table->text('plus_infos')->nullable();
            $table->foreignId('animal_id')->constrained('animals')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('information_variables');
    }
};
