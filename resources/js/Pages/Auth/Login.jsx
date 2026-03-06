import Checkbox from "@/Components/Checkbox";
import InputError from "@/Components/InputError";
import InputLabel from "@/Components/InputLabel";
import PrimaryButton from "@/Components/PrimaryButton";
import TextInput from "@/Components/TextInput";
import GuestLayout from "@/Layouts/GuestLayout";
import { Head, Link, useForm } from "@inertiajs/react";

export default function Login({ canResetPassword }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("login"), {
            onFinish: () => reset("password"),
        });
    };

    return (
        <>
            <Head title="Login" />

            <div className="flex min-h-screen bg-gray-100">
                {/* LEFT SIDE */}
                <div className="w-1/2 flex flex-col items-center justify-center">
                    <h1 className="pacifico text-4xl font-bold mb-8 text-amber-700">
                        Moe Makha Hotel
                    </h1>
                </div>

                {/* RIGHT SIDE LOGIN */}
                <div className="w-1/2 flex items-center justify-center ">
                    <div className="bg-blue-100 shadow-lg rounded-lg p-10 w-96 relative">
                        {/* green top shape */}
                        <div className="absolute top-0 left-0 w-full h-24 rounded-t-lg"></div>

                        <h2 className="pacifico text-center text-xl font-bold mt-10 mb-8 text-amber-700">
                            Login to Your Account
                        </h2>

                        <form onSubmit={submit}>
                            {/* USERNAME */}
                            <div className="mb-6">
                                <input
                                    type="email"
                                    placeholder="User Name"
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

                            {/* PASSWORD */}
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

                            {/* FORGOT PASSWORD */}
                            {canResetPassword && (
                                <div className="text-sm mb-6 text-blue-500">
                                    <Link href={route("password.request")}>
                                        Forgot Your Password?
                                    </Link>
                                </div>
                            )}

                            {/* LOGIN BUTTON */}
                            <button
                                disabled={processing}
                                className="w-full bg-amber-500 text-white py-2 rounded-full text-lg hover:bg-amber-600 transition duration-200"
                            >
                                LOGIN
                            </button>

                            {/* REGISTER */}
                            <div className="text-center mt-6 text-sm text-blue-500">
                                <Link href={route("register")}>
                                    Register Your Account
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}
