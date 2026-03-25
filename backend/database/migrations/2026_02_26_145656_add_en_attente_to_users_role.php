<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     * Modifie l'enum role pour inclure 'en-attente'.
     */
    public function up(): void
    {
        // MySQL : modifier l'enum directement avec ALTER TABLE
        DB::statement("ALTER TABLE users MODIFY COLUMN role ENUM('admin', 'employe', 'veterinaire', 'user', 'en-attente') NOT NULL DEFAULT 'en-attente'");
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        // Remettre les utilisateurs en-attente en 'user' avant de supprimer la valeur
        DB::statement("UPDATE users SET role = 'user' WHERE role = 'en-attente'");
        DB::statement("ALTER TABLE users MODIFY COLUMN role ENUM('admin', 'employe', 'veterinaire', 'user') NOT NULL DEFAULT 'user'");
    }
};
