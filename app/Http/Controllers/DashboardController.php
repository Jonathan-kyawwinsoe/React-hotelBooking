<?php

namespace App\Http\Controllers;

use App\Models\Booking; // Booking Model ကို ခေါ်သုံးပါ
use Inertia\Inertia;


class DashboardController extends Controller
{
    public function index()
    {
        // Database မှ data အစစ်များကို တွက်ချက်ခြင်း
        $totalBookings = Booking::count();
        $pendingPayments = Booking::where('status', 'Pending')->count();
        // DashboardController.php
        $recentBookings = Booking::select('id', 'guest_name', 'nrc_number', 'phone_number', 'room_type', 'status', 'check_in', 'check_out')
            ->latest()
            ->take(5)
            ->get();

        return Inertia::render('Dashboard', [
            'stats' => [
                ['label' => "Total Bookings", 'value' => $totalBookings, 'icon' => "📅", 'color' => "bg-blue-100 text-blue-600"],
                ['label' => "Available Rooms", 'value' => "12", 'icon' => "🏨", 'color' => "bg-green-100 text-green-600"],
                ['label' => "Pending Payments", 'value' => $pendingPayments, 'icon' => "💰", 'color' => "bg-amber-100 text-amber-600"],
                ['label' => "Today's Check-ins", 'value' => "8", 'icon' => "🔑", 'color' => "bg-purple-100 text-purple-600"],
            ],
            'recentBookings' => $recentBookings
        ]);
    }
}
