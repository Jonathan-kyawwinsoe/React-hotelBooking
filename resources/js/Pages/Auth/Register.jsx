import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Register() {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("register"), {
            onFinish: () => reset("password", "password_confirmation"),
        });
    };

    return (
        <>
            <Head title="Register" />

            <div className="flex min-h-screen bg-gray-100">
                {/* LEFT SIDE IMAGE / LOGO */}
                <div className="w-1/2 flex flex-col items-center justify-center">
                    <h1 className="pacifico text-4xl font-bold mb-8 text-amber-700">
                        Moe Makha Hotel
                    </h1>
                </div>

                {/* RIGHT SIDE REGISTER FORM */}
                <div className="w-1/2 flex items-center justify-center">
                    <div className="bg-blue-100 shadow-lg rounded-lg p-10 w-96 relative">
                        {/* TOP GREEN BAR */}
                        <div className="absolute top-0 left-0 w-full h-24 rounded-t-lg"></div>

                        <h2 className="text-center pacifico text-xl font-bold mt-10 mb-8 text-amber-700">
                            Register
                        </h2>

                        <form onSubmit={submit}>
                            {/* Name */}
                            <div className="mb-4">
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className="w-full border-b p-2 outline-none rounded-lg"
                                />
                                {errors.name && (
                                    <div className="text-red-500 text-sm">
                                        {errors.name}
                                    </div>
                                )}
                            </div>

                            {/* Email */}
                            <div className="mb-4">
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={data.email}
                                    onChange={(e) =>
                                        setData("email", e.target.value)
                                    }
                                    className="w-full border-b p-2 outline-none rounded-lg"
                                />
                                {errors.email && (
                                    <div className="text-red-500 text-sm">
                                        {errors.email}
                                    </div>
                                )}
                            </div>

                            {/* Password */}
                            <div className="mb-4">
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    className="w-full border-b p-2 outline-none rounded-lg"
                                />
                                {errors.password && (
                                    <div className="text-red-500 text-sm">
                                        {errors.password}
                                    </div>
                                )}
                            </div>

                            {/* Confirm Password */}
                            <div className="mb-4">
                                <input
                                    type="password"
                                    placeholder="Confirm Password"
                                    value={data.password_confirmation}
                                    onChange={(e) =>
                                        setData(
                                            "password_confirmation",
                                            e.target.value,
                                        )
                                    }
                                    className="w-full border-b p-2 outline-none rounded-lg"
                                />
                            </div>

                            {/* Register Button */}
                            <button
                                disabled={processing}
                                className="w-full bg-amber-500 hover:bg-amber-600 text-white py-2 rounded-full text-lg mt-4"
                            >
                                Register
                            </button>

                            {/* Login Link */}
                            <div className="text-center mt-6 text-sm text-blue-500">
                                <Link href={route("login")}>
                                    Already have an account? Login
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
