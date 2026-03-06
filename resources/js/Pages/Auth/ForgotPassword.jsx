import InputError from "@/Components/InputError";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function ForgotPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("password.email"), {
            onFinish: () => reset("email"),
        });
    };

    return (
        <>
            <Head title="Forgot Password" />

            <div className="flex min-h-screen bg-gray-100">
                {/* LEFT SIDE IMAGE / LOGO */}
                <div className="w-1/2 flex flex-col items-center justify-center">
                    <h1 className="pacifico text-4xl font-bold mb-8 text-amber-700">
                        Moe Makha Hotel
                    </h1>
                </div>

                {/* RIGHT SIDE FORM */}
                <div className="w-1/2 flex items-center justify-center">
                    <div className="bg-blue-100 shadow-lg rounded-lg p-10 w-96 relative">
                        {/* TOP GREEN BAR */}
                        <div className="absolute top-0 left-0 w-full h-24  rounded-t-lg"></div>

                        <h2 className="text-center pacifico text-xl font-bold mt-10 mb-8 text-amber-700">
                            Forgot Password
                        </h2>

                        {status && (
                            <div className="text-green-500 mb-4 text-sm">
                                {status}
                            </div>
                        )}

                        <form onSubmit={submit}>
                            {/* Email */}
                            <div className="mb-6">
                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className="w-full border-b p-2 outline-none rounded-lg "
                                />
                                {errors.email && (
                                    <div className="text-red-500 text-sm">
                                        {errors.email}
                                    </div>
                                )}
                            </div>

                            {/* Submit Button */}
                            <button
                                disabled={processing}
                                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 rounded-full text-lg"
                            >
                                Send Reset Link
                            </button>

                            {/* Back to Login */}
                            <div className="text-center mt-6 text-sm text-blue-500">
                                <Link href={route("login")}>Back to Login</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
