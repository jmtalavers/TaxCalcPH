<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support:Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('locations', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->enum('type', ['city', 'province']);
            $table->foreignId('parent_id')->nullable()->constrained('locations')->onDelete('cascade');
            $table->boolean('is_active')->default(true);
            $table->timestamps();
        });

        Schema::create('property_types', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->timestamps();
        });

        Schema::create('assessment_levels', function (Blueprint $table) {
            $table->id();
            $table->foreignId('property_type_id')->constrained()->onDelete('cascade');
            $table->decimal('min_value', 15, 2)->default(0);
            $table->decimal('max_value', 15, 2)->nullable();
            $table->decimal('percentage', 5, 2);
            $table->timestamps();
        });

        Schema::create('tax_rules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('location_id')->constrained()->onDelete('cascade');
            $table->decimal('basic_rate', 5, 2);
            $table->decimal('sef_rate', 5, 2)->default(1.00);
            $table->decimal('idle_land_tax_rate', 5, 2)->default(0);
            $table->timestamps();
        });

        Schema::create('leads', function (Blueprint $table) {
            $table->id();
            $table->string('email');
            $table->string('name')->nullable();
            $table->string('phone')->nullable();
            $table->decimal('property_value', 15, 2);
            $table->foreignId('location_id')->constrained();
            $table->json('results_json');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('leads');
        Schema::dropIfExists('tax_rules');
        Schema::dropIfExists('assessment_levels');
        Schema::dropIfExists('property_types');
        Schema::dropIfExists('locations');
    }
};
