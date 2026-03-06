<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = [
        'guest_name',
        'nrc_number',
        'phone_number',
        'room_type',
        'check_in',
        'check_out',
        'guests',
        'status'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
