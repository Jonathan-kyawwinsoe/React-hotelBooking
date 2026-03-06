// resources/js/Pages/Dashboard.jsx
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, router } from "@inertiajs/react";
import BookingDetailsModal from "@/Components/BookingDetail";
import { useState } from "react";
import { Link } from "@inertiajs/react";

// Controller က ပို့လိုက်တဲ့ data တွေကို props အနေနဲ့ ယူသုံးပါမယ်
export default function Dashboard({ stats, recentBookings }) {
    const [selectedBooking, setSelectedBooking] = useState(null);

    // Status ပြောင်းလဲရန် Function
    const handleStatusUpdate = (id, newStatus) => {
        router.patch(
            route("bookings.update", id),
            {
                status: newStatus,
            },
            {
                preserveScroll: true, // Page က အပေါ်ကို ပြန်မတက်သွားစေရန်
            },
        );
    };
    return (
        <AuthenticatedLayout>
            <Head title="Admin Dashboard" />

            <div className="py-8 bg-stone-50 min-h-screen">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8 space-y-6">
                    {/* --- Status Cards --- */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="bg-white p-6 rounded-xl shadow-sm border border-stone-200 flex items-center gap-4"
                            >
                                <div
                                    className={`text-2xl p-3 rounded-lg ${stat.color}`}
                                >
                                    {stat.icon}
                                </div>
                                <div>
                                    <p className="text-sm text-stone-500 font-medium">
                                        {stat.label}
                                    </p>
                                    <p className="text-2xl font-bold text-stone-800">
                                        {stat.value}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-4">
                        <Link
                            href={route("booking.create")}
                            className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg transition text-sm font-medium"
                        >
                            + New Booking
                        </Link>
                        <button className="bg-white border border-stone-300 hover:bg-stone-50 text-stone-700 px-4 py-2 rounded-lg transition text-sm font-medium">
                            Assign Rooms
                        </button>
                    </div>
                    ;{/* --- Recent Bookings Table --- */}
                    <div className="bg-white shadow-sm border border-stone-200 sm:rounded-xl overflow-hidden">
                        <div className="p-6 border-b border-stone-100">
                            <h3 className="text-lg font-semibold text-stone-800">
                                Recent Bookings
                            </h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-stone-50 text-stone-600 uppercase text-xs font-bold">
                                    <tr>
                                        <th className="px-6 py-4">
                                            Booking ID
                                        </th>
                                        <th className="px-6 py-4">
                                            Guest Name
                                        </th>
                                        <th className="px-6 py-4">Room Type</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-stone-100">
                                    {recentBookings.map((booking, idx) => (
                                        <tr
                                            key={idx}
                                            className="hover:bg-stone-50/50 transition"
                                        >
                                            <td className="px-6 py-4 font-medium text-amber-700">
                                                #{booking.id}
                                            </td>
                                            {/* DB Column names များ (ဥပမာ guest_name, room_type) ကို သတိထားပါ */}
                                            <td className="px-6 py-4 font-semibold text-stone-800">
                                                {booking.guest_name || "Guest"}
                                            </td>
                                            <td className="px-6 py-4 text-stone-600">
                                                {booking.room_type}
                                            </td>
                                            <td className="px-6 py-4">
                                                {/* Select အစား Badge ပုံစံ ပြောင်းလဲထားပါသည် */}
                                                <span
                                                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border ${
                                                        booking.status.toLowerCase() ===
                                                        "confirmed"
                                                            ? "bg-green-100 text-green-700 border-green-200"
                                                            : booking.status.toLowerCase() ===
                                                                "cancelled"
                                                              ? "bg-red-100 text-red-700 border-red-200"
                                                              : "bg-amber-100 text-amber-700 border-amber-200"
                                                    }`}
                                                >
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <button
                                                    onClick={() =>
                                                        setSelectedBooking(
                                                            booking,
                                                        )
                                                    }
                                                    className="text-blue-600 hover:underline font-medium"
                                                >
                                                    Details
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
            <BookingDetailsModal
                booking={selectedBooking}
                onClose={() => setSelectedBooking(null)}
            />
        </AuthenticatedLayout>
    );
}
