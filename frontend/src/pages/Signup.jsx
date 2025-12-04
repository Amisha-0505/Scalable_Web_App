
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                alert(data.message || "Registration failed");
                return;
            }

            // Save token
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            alert("User registered successfully!");
            navigate("/dashboard");

        } catch (error) {
            console.error("Error:", error);
        }

        setLoading(false);
    };


    return (
        <div className="h-screen flex items-center justify-center bg-[#0f0f15]">
            <div className="w-full max-w-5xl bg-[#191924] rounded-3xl shadow-2xl overflow-hidden flex">

                {/* LEFT SECTION */}
                <div className="hidden md:flex w-1/2 relative">
                    <img
                        src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
                        className="w-full h-full object-cover opacity-90"
                        alt="cover"
                    />
                </div>

                {/* RIGHT SECTION */}
                <div className="w-full md:w-1/2 p-10 text-white flex items-center">
                    <div className="w-full">

                        <h2 className="text-4xl font-bold mb-6">Create an account</h2>
                        <p className="text-gray-400 text-sm mb-8">
                            Already have an account?{" "}
                            <Link to="/login" className="text-purple-400">Log in</Link>
                        </p>

                        {error && (
                            <p className="text-red-400 mb-3 text-sm">{error}</p>
                        )}

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div className="flex gap-4">
                                <div className="w-1/2">
                                    <label className="block text-sm text-gray-300 mb-1">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-[#262636] rounded-xl outline-none text-white"
                                        placeholder="Enter first name"
                                        required
                                    />
                                </div>

                                <div className="w-1/2">
                                    <label className="block text-sm text-gray-300 mb-1">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-[#262636] rounded-xl outline-none text-white"
                                        placeholder="Enter last name"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-[#262636] rounded-xl outline-none text-white"
                                    placeholder="Enter email"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-gray-300 mb-1">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    onChange={handleChange}
                                    className="w-full px-4 py-3 bg-[#262636] rounded-xl outline-none text-white"
                                    placeholder="Enter password"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-purple-600 hover:bg-purple-700 transition rounded-xl font-semibold text-white"
                            >
                                {loading ? "Creating..." : "Create Account"}
                            </button>

                        </form>

                    </div>
                </div>
            </div>
        </div>
    );
}
