import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Profile({ refreshUser}) {
    const token = localStorage.getItem("token");

    const [user, setUser] = useState(() => 
    JSON.parse(localStorage.getItem("user")) || {
        firstName: "",
        lastName: "",
        email: "",
        role: "",
    }
);


    // Load user data from backend
    useEffect(() => {
        axios
            .get(`${import.meta.env.VITE_API_URL}/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            .then((res) => {
                setUser(res.data.user);
                localStorage.setItem("user", JSON.stringify(res.data.user)); // sync local
            })
            .catch((err) => console.error(err));
    }, []);

    // Handle input
    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    // Save to backend
    const handleSave = async () => {
        try {
            const { data } = await axios.put(
               `${import.meta.env.VITE_API_URL}/profile`,
                user,
                { headers: { Authorization: `Bearer ${token}` } }
            );

            setUser(data.user);
            localStorage.setItem("user", JSON.stringify(data.user));
            refreshUser();
            alert("Profile Updated Successfully!");
        } catch (err) {
            console.error(err);
            alert("Error updating profile");
        }
    };

    const initials = `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase();

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6">
            <h1 className="text-3xl font-semibold mb-6">Profile</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* LEFT CARD */}
                <div className="bg-white/10 backdrop-blur-lg border border-white/10 shadow-xl rounded-2xl p-6 flex flex-col items-center">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-4xl font-bold">
                        {initials}
                    </div>

                    <h2 className="text-xl font-semibold mt-4">
                        {user.firstName} {user.lastName}
                    </h2>

                    <p className="text-gray-300 text-sm">{user.role}</p>

                    <div className="w-full mt-6 space-y-2 text-sm text-gray-300">
                        <p><span className="font-semibold text-gray-100">Email:</span> {user.email}</p>
                        <p><span className="font-semibold text-gray-100">Role:</span> {user.role}</p>
                    </div>
                </div>

                {/* RIGHT FORM */}
                <div className="lg:col-span-2 bg-white/10 backdrop-blur-xl border border-white/10 rounded-2xl shadow-xl p-6">

                    <h2 className="text-lg font-semibold mb-4">Edit Profile</h2>

                    <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        {/* Inputs */}
                        <div>
                            <label className="block text-sm mb-1">First Name</label>
                            <input className="w-full p-3 rounded-lg bg-white/5 border border-white/10"
                                type="text"
                                name="firstName"
                                value={user.firstName}
                                onChange={handleChange} />
                        </div>

                        <div>
                            <label className="block text-sm mb-1">Last Name</label>
                            <input className="w-full p-3 rounded-lg bg-white/5 border border-white/10"
                                type="text"
                                name="lastName"
                                value={user.lastName}
                                onChange={handleChange} />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm mb-1">Email</label>
                            <input className="w-full p-3 rounded-lg bg-white/5 border border-white/10"
                                type="email"
                                name="email"
                                value={user.email}
                                onChange={handleChange} />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm mb-1">Role</label>
                            <input className="w-full p-3 rounded-lg bg-white/5 border border-white/10"
                                type="text"
                                name="role"
                                value={user.role}
                                onChange={handleChange} />
                        </div>

                        {/* SAVE */}
                        <div className="md:col-span-2 flex justify-end">
                            <button
                                type="button"
                                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg"
                                onClick={handleSave}
                            >
                                Save Changes
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
}
