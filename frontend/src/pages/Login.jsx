import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // If already logged in → redirect
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) navigate("/dashboard");
    }, [navigate]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.message || "Invalid email or password");
                setLoading(false);
                return;
            }

            // Save token
            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));
            // Redirect
            navigate("/dashboard");

        } catch (err) {
            console.error(err);
            setError("Something went wrong. Try again.");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#0f0f15] p-6">
            <div className="w-full max-w-5xl bg-[#191924] rounded-3xl shadow-2xl overflow-hidden flex">

                {/* LEFT FORM SECTION */}
                <div className="w-full md:w-1/2 p-10 text-white flex items-center">
                    <div className="w-full">
                        <h2 className="text-4xl font-bold mb-6">Welcome Back</h2>
                        <p className="text-gray-400 text-sm mb-8">
                            Don’t have an account?{" "}
                            <Link to="/" className="text-purple-400">Create one</Link>
                        </p>

                        {error && (
                            <p className="text-red-400 mb-3 text-sm">{error}</p>
                        )}

                        <form className="space-y-5" onSubmit={handleSubmit}>

                            {/* EMAIL */}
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

                            {/* PASSWORD */}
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

                            {/* SUBMIT */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3 bg-purple-600 hover:bg-purple-700 transition rounded-xl font-semibold text-white disabled:opacity-40"
                            >
                                {loading ? "Logging in..." : "Log In"}
                            </button>

                        </form>
                    </div>
                </div>

                {/* RIGHT IMAGE SECTION */}
                <div className="hidden md:flex w-1/2 relative">
                    <img
                        src="https://images.unsplash.com/photo-1521791055366-0d553872125f"
                        className="w-full h-full object-cover opacity-90"
                        alt="cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#191924] via-transparent to-transparent"></div>

                    <div className="absolute bottom-10 left-10 text-white space-y-2">
                        <h1 className="text-3xl font-bold">Welcome Back,</h1>
                        <h1 className="text-3xl font-bold">Let’s Continue</h1>
                        <div className="flex space-x-2 mt-4">
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                            <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                            <div className="w-3 h-3 rounded-full bg-gray-400"></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
