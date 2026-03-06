import { Head, Link } from "@inertiajs/react";
import { useState } from "react"; // <--- ၁။ ဒါလေး ထည့်ပါ
import BookingForm from "@/Components/BookingForm"; // BookingForm ဖိုင်ရှိဖို့ လိုပါမယ်

export default function Welcome({ auth }) {
    // ၂။ Form အဖွင့်အပိတ်ကို ထိန်းချုပ်မည့် State (အစပိုင်းမှာ ဖျောက်ထားမည်)
    const [isBookingOpen, setIsBookingOpen] = useState(false);

    return (
        <div className="min-h-screen bg-stone-50 text-stone-900 font-sans">
            <Head title="Moe Makha Hotel - Welcome" />

            {/* --- Navigation Bar (မူရင်းအတိုင်း) --- */}
            <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-stone-200 px-6 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold tracking-wider text-amber-700">
                    MOE MAKHA{" "}
                    <span className="text-stone-500 font-light text-sm">
                        HOTEL
                    </span>
                </div>
                <div className="flex gap-6 items-center">
                    <Link
                        href="#rooms"
                        className="hover:text-amber-600 transition"
                    >
                        Rooms
                    </Link>
                    <Link
                        href="#services"
                        className="hover:text-amber-600 transition"
                    >
                        Services
                    </Link>
                    {auth.user ? (
                        <Link
                            href={route("dashboard")}
                            className="bg-amber-700 text-white px-5 py-2 rounded-full hover:bg-amber-800 transition "
                        >
                            My Booking
                        </Link>
                    ) : (
                        <div className="flex gap-4">
                            <Link
                                href={route("login")}
                                className="bg-stone-900 text-white px-5 py-2 rounded-full hover:bg-stone-800 transition"
                            >
                                Join Now
                            </Link>
                        </div>
                    )}
                </div>
            </nav>

            {/* --- Hero Section --- */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=2070"
                    className="absolute inset-0 w-full h-full object-cover"
                    alt="Moe Makha Hotel Exterior"
                />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative text-center text-white px-4">
                    <h1 className="text-5xl md:text-7xl font-serif mb-4">
                        Welcome to Moe Makha
                    </h1>
                    <p className="text-xl md:text-2xl font-light mb-8 max-w-2xl mx-auto">
                        Experience Burmese hospitality with modern luxury in the
                        heart of the city.
                    </p>

                    {/* ၃။ Button ကို နှိပ်လိုက်တိုင်း State ကို ပြောင်းလဲစေခြင်း */}
                    <button
                        onClick={() => setIsBookingOpen(!isBookingOpen)}
                        className="bg-amber-600 text-white px-8 py-4 text-lg font-medium rounded-lg hover:bg-amber-700 transition duration-300 shadow-lg"
                    >
                        {isBookingOpen ? "HIDE BOOKING FORM" : "BOOK YOUR STAY"}
                    </button>
                </div>
            </section>

            {/* ၄။ Booking Box (isBookingOpen က true ဖြစ်မှသာ ပေါ်လာမည်) */}
            {isBookingOpen && (
                <div className="py-16 bg-stone-100 border-b border-stone-200 shadow-inner">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-10">
                            <h2 className="text-3xl font-serif text-stone-800 uppercase tracking-widest">
                                Reservation Form
                            </h2>
                            <div className="h-0.5 w-16 bg-amber-600 mx-auto mt-2"></div>
                        </div>

                        {/* ခေါ်သုံးမည့် Form Component */}
                        <BookingForm onClose={() => setIsBookingOpen(false)} />
                    </div>
                </div>
            )}

            {/* --- ကျန်ရှိနေသည့် Services Section နှင့် Footer များ --- */}
            <section id="services" className="py-20 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-serif mb-2">
                        Our Premium Services
                    </h2>
                    <div className="h-1 w-20 bg-amber-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="text-center p-6 border border-stone-100 rounded-xl hover:shadow-lg transition">
                        <div className="text-4xl mb-4 text-amber-700">🏊‍♂️</div>
                        <h3 className="text-xl font-semibold mb-2">
                            Infinity Pool
                        </h3>
                        <p className="text-stone-500">
                            Enjoy a refreshing dip with a panoramic view of the
                            city skyline.
                        </p>
                    </div>
                    <div className="text-center p-6 border border-stone-100 rounded-xl hover:shadow-lg transition">
                        <div className="text-4xl mb-4 text-amber-700">🍽️</div>
                        <h3 className="text-xl font-semibold mb-2">
                            Fine Dining
                        </h3>
                        <p className="text-stone-500">
                            Authentic Burmese cuisine and International dishes
                            prepared by top chefs.
                        </p>
                    </div>
                    <div className="text-center p-6 border border-stone-100 rounded-xl hover:shadow-lg transition">
                        <div className="text-4xl mb-4 text-amber-700">💆‍♀️</div>
                        <h3 className="text-xl font-semibold mb-2">
                            Luxury Spa
                        </h3>
                        <p className="text-stone-500">
                            Rejuvenate your soul with our traditional herbal
                            massage treatments.
                        </p>
                    </div>
                </div>
            </section>

            {/* --- Footer --- */}
            <footer className="bg-stone-900 text-stone-400 py-12 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-stone-800 pb-8">
                    <div>
                        <h4 className="text-white font-bold mb-4">
                            MOE MAKHA HOTEL
                        </h4>
                        <p className="text-sm">
                            No. 123, Luxury Road, <br />
                            Yangon, Myanmar.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">CONTACT</h4>
                        <p className="text-sm">Phone: +95 9 123 456 789</p>
                        <p className="text-sm">Email: info@moemakha.com</p>
                    </div>
                    <div className="flex gap-4">
                        {/* Social Icons Placeholder */}
                        <span className="hover:text-white cursor-pointer">
                            Facebook
                        </span>
                        <span className="hover:text-white cursor-pointer">
                            Instagram
                        </span>
                    </div>
                </div>
                <div className="text-center mt-8 text-xs">
                    © 2026 Moe Makha Hotel. All rights reserved.
                </div>
            </footer>
        </div>
    );
}

