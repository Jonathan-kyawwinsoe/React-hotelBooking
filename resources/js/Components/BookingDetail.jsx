// resources/js/Components/BookingDetailsModal.jsx

export default function BookingDetailsModal({ booking, onClose }) {
    if (!booking) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-stone-200 animate-in fade-in zoom-in duration-300">
                {/* Header */}
                <div className="bg-stone-900 text-white p-6 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-serif tracking-wide">
                            Booking Details
                        </h3>
                        <p className="text-stone-400 text-[10px] uppercase tracking-widest mt-1">
                            Guest Information
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-stone-400 hover:text-white text-3xl transition"
                    >
                        &times;
                    </button>
                </div>

                {/* Body */}
                <div className="p-8 space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                        <DetailItem
                            label="Booking ID"
                            value={`#${booking.id}`}
                            highlight
                        />
                        <DetailItem
                            label="Status"
                            value={booking.status}
                            isStatus
                        />
                        <div className="col-span-2 border-t border-stone-100 pt-4">
                            <DetailItem
                                label="Guest Name"
                                value={booking.guest_name || "Guest User"}
                            />
                        </div>
                        <div>
                            <DetailItem
                                label="NRC Number"
                                value={booking.nrc_number || "Not Provided"}
                            />
                        </div>
                        <div>
                            <DetailItem
                                label="Phone Number"
                                value={booking.phone_number || "Not Provided"}
                            />
                        </div>
                        <DetailItem
                            label="Room Type"
                            value={booking.room_type}
                        />
                        <DetailItem
                            label="Number of Guests"
                            value={`${booking.guests || 1} Persons`}
                        />
                        <div className="col-span-2 grid grid-cols-2 gap-4 bg-stone-50 p-4 rounded-lg">
                            <DetailItem
                                label="Check-In"
                                value={booking.check_in}
                                isDate
                            />
                            <DetailItem
                                label="Check-Out"
                                value={booking.check_out}
                                isDate
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 bg-stone-50 border-t border-stone-100 text-right">
                    <button
                        onClick={onClose}
                        className="bg-stone-900 text-white px-8 py-3 text-xs font-bold tracking-[0.2em] uppercase hover:bg-amber-700 transition duration-300"
                    >
                        Close Window
                    </button>
                </div>
            </div>
        </div>
    );
}

// Modal ထဲမှာ သုံးမယ့် အသေးစား Component လေး (Code ပိုရှင်းသွားအောင်)
function DetailItem({ label, value, highlight, isStatus, isDate }) {
    return (
        <div>
            <p className="text-stone-400 uppercase tracking-widest text-[9px] font-bold mb-1">
                {label}
            </p>
            <p
                className={`
                ${highlight ? "text-xl font-serif text-amber-700" : "text-stone-800 font-medium"}
                ${isStatus ? "text-green-600" : ""}
                ${isDate ? "font-mono text-xs" : ""}
            `}
            >
                {value}
            </p>
        </div>
    );
}
