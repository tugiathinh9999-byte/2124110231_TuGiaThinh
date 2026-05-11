"use client";
import { useContext } from "react";
import { AuthContext } from "@/context/AuthProvider";
import { logout } from "@/services/authService";

export default function AdminHeader() {
    const { user, setUser } = useContext(AuthContext);

    const handleLogout = () => {
        logout();
        setUser(null);
    };

    return (
        <header className="w-full bg-white border-b border-gray-200 shadow-sm">
            <div className="flex items-center justify-between px-6 py-4">

                {/* Left */}
                <h2 className="text-lg font-semibold text-gray-800">
                    Admin Panel
                </h2>

                {/* Right */}
                <div className="flex items-center gap-4">

                    {/* Greeting */}
                    <span className="text-sm text-gray-600">
                        Xin chào, Admin
                    </span>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="px-4 py-1.5 text-sm font-medium rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition"
                    >
                        Logout
                    </button>

                </div>
            </div>
        </header>
    );
}