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
        Schema::create('bookings', function (Blueprint $table) {
            $table->id();
            // ->after() တွေကို ဖျက်ပြီး column နေရာကို ဒီတိုင်းပဲ ထားလိုက်ပါ
            $table->string('guest_name');
            $table->string('nrc_number');
            $table->string('phone_number');
            $table->string('room_type');
            $table->date('check_in');
            $table->date('check_out'); // သင့် migration ထဲက နာမည်အတိုင်းထားပါ
            $table->integer('guests');
            $table->text('special_requests')->nullable();
            $table->string('status')->default('pending');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bookings');
    }
};
