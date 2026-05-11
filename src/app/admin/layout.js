"use client";
import AdminHeader from "@/components/admin/AdminHeader";
import Sidebar from "@/components/admin/Sidebar";
import Footer from "@/components/shop/Footer";

import { useContext, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthContext } from "@/context/AuthProvider";

export default function AdminLayout({ children }) {
    const { user, loading } = useContext(AuthContext);
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push("/");
        }
    }, [user, router, loading]);

    if (loading || !user) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-gray-500">Đang xác thực... Vui lòng chờ.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-100">

            {/* Header */}
            <AdminHeader />

            {/* Layout */}
            <div className="flex flex-1 overflow-hidden">

                {/* Sidebar */}
                <aside className="w-64 shrink-0 bg-white border-r border-gray-200">
                    <Sidebar />
                </aside>

                {/* Content */}
                <main className="flex-1 p-6 overflow-y-auto">
                    <div className="bg-white rounded-xl shadow p-6 min-h-full">
                        {children}
                    </div>
                </main>

            </div>

            {/* Footer */}
            <Footer />

        </div>
    );
}