import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, router, usePage, useForm } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import Swal from 'sweetalert2';

export default function Manage({ auth, bookings }) {
    const { flash } = usePage().props;
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedBooking, setSelectedBooking] = useState(null);

    // Edit Form အတွက် useForm သုံးပါမယ်
    const { data, setData, patch, processing, reset } = useForm({
        guest_name: '',
        phone_number: '',
        room_type: '',
        status: '',
    });

    useEffect(() => {
        if (flash && flash.message) {
            Swal.fire({ icon: 'success', title: 'အောင်မြင်ပါသည်', text: flash.message, timer: 2000, showConfirmButton: false });
        }
    }, [flash]);

    // Edit ခလုတ်နှိပ်ရင် Data တွေကို Form ထဲထည့်ပြီး Modal ဖွင့်ပါမယ်
    const openEditModal = (booking) => {
        setSelectedBooking(booking);
        setData({
            guest_name: booking.guest_name,
            phone_number: booking.phone_number,
            room_type: booking.room_type,
            status: booking.status,
        });
        setIsEditOpen(true);
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        patch(route('bookings.update', selectedBooking.id), {
            onSuccess: () => {
                setIsEditOpen(false);
                reset();
            },
        });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: 'သေချာပါသလား?',
            text: "ဖျက်လိုက်ရင် ပြန်ယူလို့ မရတော့ပါဘူး!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonText: 'ဖျက်မည်',
            cancelButtonText: 'မဖျက်တော့ပါ'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(route('bookings.destroy', id));
            }
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Manage Bookings" />
            <div className="py-12 px-6">
                <div className="max-w-7xl mx-auto bg-white p-6 shadow rounded-lg overflow-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead className="bg-stone-50">
                            <tr>
                                <th className="p-4 border-b">Guest Info</th>
                                <th className="p-4 border-b">Room</th>
                                <th className="p-4 border-b">Status</th>
                                <th className="p-4 border-b text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-stone-50">
                                    <td className="p-4 border-b">
                                        <div className="font-bold">{booking.guest_name}</div>
                                        <div className="text-xs text-stone-400">{booking.phone_number}</div>
                                    </td>
                                    <td className="p-4 border-b uppercase text-sm">{booking.room_type}</td>
                                    <td className="p-4 border-b">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                    <td className="p-4 border-b text-center space-x-4">
                                        <button onClick={() => openEditModal(booking)} className="text-blue-500 hover:underline text-sm font-bold">Edit</button>
                                        <button onClick={() => handleDelete(booking.id)} className="text-red-500 hover:underline text-sm font-bold">Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* --- Edit Modal --- */}
            {isEditOpen && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white p-8 rounded-xl shadow-2xl max-w-md w-full animate-in zoom-in duration-200">
                        <h2 className="text-xl font-serif mb-6 border-b pb-2">Edit Reservation</h2>
                        <form onSubmit={handleUpdate} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Guest Name</label>
                                <input type="text" value={data.guest_name} onChange={e => setData('guest_name', e.target.value)} className="w-full border-stone-200 rounded-lg" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Phone Number</label>
                                <input type="text" value={data.phone_number} onChange={e => setData('phone_number', e.target.value)} className="w-full border-stone-200 rounded-lg" required />
                            </div>
                            <div>
                                <label className="block text-xs font-bold uppercase text-stone-500 mb-1">Status</label>
                                <select value={data.status} onChange={e => setData('status', e.target.value)} className="w-full border-stone-200 rounded-lg">
                                    <option value="pending">Pending</option>
                                    <option value="confirmed">Confirmed</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </div>
                            <div className="flex justify-end space-x-3 mt-6">
                                <button type="button" onClick={() => setIsEditOpen(false)} className="px-4 py-2 text-sm text-stone-500">Cancel</button>
                                <button type="submit" disabled={processing} className="px-6 py-2 bg-stone-800 text-white rounded-lg text-sm hover:bg-black transition">
                                    {processing ? 'Saving...' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
