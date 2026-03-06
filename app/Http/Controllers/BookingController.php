<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingController extends Controller
{
    // Booking Form ကို ပြရန်
    public function create()
    {
        return Inertia::render('Booking');
    }

    // Data သိမ်းဆည်းရန်
    public function store(Request $request)
    {
        $validated = $request->validate([
            'guest_name' => 'required|string|max:255',
            'nrc_number' => 'required|string',
            'phone_number' => 'required|string',
            'room_type' => 'required|string',
            'check_in' => 'required|date|after_or_equal:today',
            'check_out' => 'required|date|after:check_in',
            'guests' => 'required|integer|min:1',
            'special_requests' => 'nullable|string',
        ]);


        $booking = Booking::create($validated);

        return back()->with('message', 'သင့်ရဲ့ Reservation အောင်မြင်စွာ တင်ပြီးပါပြီ။');
    }
    // BookingController.php ထဲတွင် ထည့်ရန်

    public function manage()
    {
        // Booking အားလုံးကို ဆွဲထုတ်ပြီး Manage Page သို့ ပို့မည်
        return Inertia::render('Bookings/Manage', [
            'bookings' => Booking::latest()->get()
        ]);
    }

    public function update(Request $request, Booking $booking)
    {
        $validated = $request->validate([
            'guest_name' => 'required|string|max:255',
            'phone_number' => 'required|string',
            'room_type' => 'required|string',
            'status' => 'required|string',
        ]);

        $booking->update($validated);

        return back()->with('message', 'Booking အချက်အလက်များကို ပြင်ဆင်ပြီးပါပြီ။');
    }

    public function destroy(Booking $booking)
    {
        // Booking ဖျက်ဆီးခြင်း
        $booking->delete();
        return back()->with('message', 'Booking deleted successfully!');
    }
}
