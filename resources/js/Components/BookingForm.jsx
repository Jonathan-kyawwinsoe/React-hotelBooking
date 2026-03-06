import { useForm } from "@inertiajs/react";
import { useState, useEffect } from "react";

export default function BookingForm({ onClose }) {
    // onClose prop ထည့်ထားပေးပါတယ်
    const roomPrices = {
        standard: 60000,
        deluxe: 100000,
        suite: 250000,
    };

    const { data, setData, post, processing, errors } = useForm({
        guest_name: "",
        nrc_number: "",
        phone_number: "",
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
        // ၁။ Background Blur နဲ့ Overlay အပိုင်း
        <div
            onClick={onClose}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-md overflow-y-auto"
        >
            {/* ၂။ Modal Container (သင့်ရဲ့ မူရင်း Grid Layout ကို Animation ထည့်ထားပါတယ်) */}
            <div
                onClick={(e) => e.stopPropagation()}
                className="relative grid grid-cols-1 lg:grid-cols-3 gap-0 bg-white shadow-2xl overflow-hidden border border-stone-100 max-w-6xl w-full animate-in fade-in zoom-in duration-300"
            >
                {/* ၃။ Modal ပိတ်ရန် ခလုတ် */}

                <div className="lg:col-span-2 p-8 md:p-12 overflow-y-auto max-h-[85vh] lg:max-h-none">
                    <form onSubmit={submit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* (၂) Personal Information Section */}
                            <div className="md:col-span-2">
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">
                                    01. Guest Name
                                </label>
                                <input
                                    type="text"
                                    placeholder="Enter full name"
                                    className="w-full border-0 border-b border-stone-200 focus:ring-0 focus:border-amber-600 py-3 px-0 text-lg font-serif transition-all"
                                    value={data.guest_name}
                                    onChange={(e) =>
                                        setData("guest_name", e.target.value)
                                    }
                                />
                                {errors.guest_name && (
                                    <p className="text-red-500 text-xs mt-1 italic">
                                        {errors.guest_name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">
                                    02. NRC Number
                                </label>
                                <input
                                    type="text"
                                    placeholder="12/YAKANA(N)000000"
                                    className="w-full border-0 border-b border-stone-200 focus:ring-0 focus:border-amber-600 py-3 px-0 font-sans transition-all"
                                    value={data.nrc_number}
                                    onChange={(e) =>
                                        setData("nrc_number", e.target.value)
                                    }
                                />
                                {errors.nrc_number && (
                                    <p className="text-red-500 text-xs mt-1 italic">
                                        {errors.nrc_number}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">
                                    03. Phone Number
                                </label>
                                <input
                                    type="tel"
                                    placeholder="09-xxxxxxxxx"
                                    className="w-full border-0 border-b border-stone-200 focus:ring-0 focus:border-amber-600 py-3 px-0 font-sans transition-all"
                                    value={data.phone_number}
                                    onChange={(e) =>
                                        setData("phone_number", e.target.value)
                                    }
                                />
                                {errors.phone_number && (
                                    <p className="text-red-500 text-xs mt-1 italic">
                                        {errors.phone_number}
                                    </p>
                                )}
                            </div>

                            {/* Stay Details */}
                            <div className="md:col-span-2">
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block border-t border-stone-50 pt-4">
                                    04. Select Accomodation
                                </label>
                                <select
                                    className="w-full border-0 border-b border-stone-200 focus:ring-0 focus:border-amber-600 py-3 px-0 text-lg font-serif transition-all"
                                    value={data.room_type}
                                    onChange={(e) =>
                                        setData("room_type", e.target.value)
                                    }
                                >
                                    <option value="">
                                        Choose your room...
                                    </option>
                                    <option value="standard">
                                        Standard Sanctuary (60,000 MMK / Night)
                                    </option>
                                    <option value="deluxe">
                                        Deluxe Haven (100,000 MMK / Night)
                                    </option>
                                    <option value="suite">
                                        Executive Suite (250,000 MMK / Night)
                                    </option>
                                </select>
                                {errors.room_type && (
                                    <p className="text-red-500 text-xs mt-2 italic">
                                        {errors.room_type}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">
                                    05. Arrival Date
                                </label>
                                <input
                                    type="date"
                                    className="w-full border-0 border-b border-stone-200 focus:ring-0 focus:border-amber-600 py-3 px-0 font-sans transition-all"
                                    onChange={(e) =>
                                        setData("check_in", e.target.value)
                                    }
                                />
                            </div>

                            <div>
                                <label className="text-[10px] uppercase tracking-[0.2em] font-bold text-stone-400 mb-2 block">
                                    06. Departure Date
                                </label>
                                <input
                                    type="date"
                                    className="w-full border-0 border-b border-stone-200 focus:ring-0 focus:border-amber-600 py-3 px-0 font-sans transition-all"
                                    onChange={(e) =>
                                        setData("check_out", e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full md:w-auto bg-stone-900 text-white px-12 py-4 text-xs font-bold tracking-[0.3em] uppercase hover:bg-amber-700 transition-colors duration-500 disabled:opacity-50 shadow-lg"
                        >
                            {processing
                                ? "Securing your stay..."
                                : "Confirm Reservation"}
                        </button>
                    </form>
                </div>

                {/* Right Side: Price Summary Card (မူရင်းအတိုင်း မပြောင်းလဲပါ) */}
                <div className="bg-stone-50 p-8 md:p-12 border-l border-stone-100 flex flex-col justify-between">
                    <div>
                        <h3 className="text-xs uppercase tracking-[0.3em] font-bold text-stone-800 mb-8 border-b border-stone-200 pb-4">
                            Your Stay Summary
                        </h3>
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 z-10 text-stone-400 hover:text-stone-800 text-2xl transition"
                        >
                            &times;
                        </button>

                        <div className="space-y-6">
                            <div className="flex justify-between items-end">
                                <span className="text-stone-400 text-sm italic">
                                    Guest
                                </span>
                                <span className="text-md font-medium text-stone-800 truncate max-w-[150px]">
                                    {data.guest_name || "-"}
                                </span>
                            </div>

                            <div className="flex justify-between items-end">
                                <span className="text-stone-400 text-sm italic">
                                    Duration
                                </span>
                                <span className="text-xl font-serif">
                                    {nights} Nights
                                </span>
                            </div>

                            <div className="flex justify-between items-end">
                                <span className="text-stone-400 text-sm italic">
                                    Room Rate
                                </span>
                                <span className="text-stone-600 text-sm">
                                    {data.room_type
                                        ? `${roomPrices[data.room_type].toLocaleString()} MMK`
                                        : "-"}
                                </span>
                            </div>

                            <div className="pt-6 border-t border-stone-200">
                                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-amber-700 block mb-2">
                                    Total Estimated Amount
                                </span>
                                <div className="text-3xl font-serif text-stone-900">
                                    {totalAmount.toLocaleString()}{" "}
                                    <span className="text-sm font-sans text-stone-400">
                                        MMK
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-12 p-4 bg-amber-50 border border-amber-100 rounded-sm italic text-[10px] text-amber-800">
                        * Please ensure your NRC matches your identity at
                        check-in.
                    </div>
                </div>
            </div>
        </div>
    );
}
