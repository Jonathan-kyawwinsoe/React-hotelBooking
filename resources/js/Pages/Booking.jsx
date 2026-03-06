import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Head, useForm } from "@inertiajs/react";
import { useState, useEffect } from "react";

export default function Booking() {
    const roomPrices = {
        standard: 60000,
        deluxe: 100000,
        suite: 250000,
    };

    // (၁) useForm ထဲမှာ feature အသစ် ၃ ခု ထပ်ထည့်လိုက်ပါတယ်
    const { data, setData, post, processing, errors } = useForm({
        guest_name: "", // အမည်
        nrc_number: "", // မှတ်ပုံတင်
        phone_number: "", // ဖုန်းနံပါတ်
        room_type: "",
        check_in: "",
        check_out: "",
        guests: 1,
        special_requests: "",
    });

    const [totalAmount, setTotalAmount] = useState(0);
    const [nights, setNights] = useState(0);

    useEffect(() => {
        if (data.check_in && data.check_out && data.room_type) {
            const start = new Date(data.check_in);
            const end = new Date(data.check_out);
            const diffTime = end - start;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays > 0) {
                setNights(diffDays);
                setTotalAmount(diffDays * roomPrices[data.room_type]);
            } else {
                setNights(0);
                setTotalAmount(0);
            }
        }
    }, [data.check_in, data.check_out, data.room_type]);

    const submit = (e) => {
        e.preventDefault();
        post(route("bookings.store"));
    };

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-bold text-stone-800">
                    Room Reservation
                </h2>
            }
        >
            <Head title="Book a Room" />

            <div className="py-12 bg-stone-50 min-h-screen">
                <div className="mx-auto max-w-5xl sm:px-6 lg:px-8 flex flex-col md:flex-row gap-6">
                    <div className="flex-1 bg-white p-8 shadow-sm border border-stone-200 rounded-xl">
                        <form onSubmit={submit} className="space-y-6">
                            {/* --- Personal Information Section --- */}
                            <div className="grid grid-cols-1 gap-6 border-b border-stone-100 pb-6">
                                <h3 className="text-amber-700 font-bold uppercase tracking-wider text-xs">
                                    Personal Information
                                </h3>

                                {/* Name Input */}
                                <div>
                                    <label className="block text-sm font-semibold text-stone-700">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Enter Name"
                                        className="mt-1 block w-full border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                        value={data.guest_name}
                                        onChange={(e) =>
                                            setData(
                                                "guest_name",
                                                e.target.value,
                                            )
                                        }
                                    />
                                    {errors.guest_name && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.guest_name}
                                        </div>
                                    )}
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {/* NRC Input */}
                                    <div>
                                        <label className="block text-sm font-semibold text-stone-700">
                                            NRC Number
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="12/YAKANA(N)123456"
                                            className="mt-1 block w-full border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                            value={data.nrc_number}
                                            onChange={(e) =>
                                                setData(
                                                    "nrc_number",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {errors.nrc_number && (
                                            <div className="text-red-500 text-xs mt-1">
                                                {errors.nrc_number}
                                            </div>
                                        )}
                                    </div>

                                    {/* Phone Input */}
                                    <div>
                                        <label className="block text-sm font-semibold text-stone-700">
                                            Phone Number
                                        </label>
                                        <input
                                            type="tel"
                                            placeholder="09 123 456 789"
                                            className="mt-1 block w-full border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                            value={data.phone_number}
                                            onChange={(e) =>
                                                setData(
                                                    "phone_number",
                                                    e.target.value,
                                                )
                                            }
                                        />
                                        {errors.phone_number && (
                                            <div className="text-red-500 text-xs mt-1">
                                                {errors.phone_number}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* --- Room Selection Section --- */}
                            <div className="pt-2">
                                <h3 className="text-amber-700 font-bold uppercase tracking-wider text-xs mb-4">
                                    Stay Details
                                </h3>
                                <label className="block text-sm font-semibold text-stone-700">
                                    Room Type
                                </label>
                                <select
                                    className="mt-1 block w-full border-stone-300 rounded-md shadow-sm focus:ring-amber-500 focus:border-amber-500"
                                    value={data.room_type}
                                    onChange={(e) =>
                                        setData("room_type", e.target.value)
                                    }
                                >
                                    <option value="">Select Room Type</option>
                                    <option value="standard">
                                        Standard (60,000 MMK)
                                    </option>
                                    <option value="deluxe">
                                        Deluxe (100,000 MMK)
                                    </option>
                                    <option value="suite">
                                        Executive Suite (250,000 MMK)
                                    </option>
                                </select>
                                {errors.room_type && (
                                    <div className="text-red-500 text-xs mt-1">
                                        {errors.room_type}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-stone-700">
                                        Check-in Date
                                    </label>
                                    <input
                                        type="date"
                                        className="mt-1 block w-full border-stone-300 rounded-md"
                                        onChange={(e) =>
                                            setData("check_in", e.target.value)
                                        }
                                    />
                                    {errors.check_in && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.check_in}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-stone-700">
                                        Check-out Date
                                    </label>
                                    <input
                                        type="date"
                                        className="mt-1 block w-full border-stone-300 rounded-md"
                                        onChange={(e) =>
                                            setData("check_out", e.target.value)
                                        }
                                    />
                                    {errors.check_out && (
                                        <div className="text-red-500 text-xs mt-1">
                                            {errors.check_out}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full bg-amber-700 text-white py-4 rounded-lg font-bold hover:bg-amber-800 transition disabled:opacity-50 shadow-md"
                            >
                                {processing
                                    ? "Processing..."
                                    : "CONFIRM RESERVATION"}
                            </button>
                        </form>
                    </div>

                    {/* --- Summary Side Card --- */}
                    <div className="w-full md:w-80">
                        <div className="bg-amber-50 p-6 rounded-xl border border-amber-200 sticky top-20 shadow-sm">
                            <h3 className="font-bold text-amber-900 mb-4 border-b border-amber-200 pb-2">
                                Stay Summary
                            </h3>
                            <div className="space-y-3 text-sm text-amber-800">
                                <div className="flex justify-between font-medium">
                                    <span>Guest:</span>
                                    <span>{data.guest_name || "-"}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Total Nights:</span>
                                    <span className="font-bold">
                                        {nights} Nights
                                    </span>
                                </div>
                                <div className="flex justify-between text-lg font-black border-t border-amber-200 pt-3 mt-3">
                                    <span>Total Pay:</span>
                                    <span>
                                        {totalAmount.toLocaleString()} MMK
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
