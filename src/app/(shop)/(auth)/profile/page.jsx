"use client";

import { useEffect, useState } from "react";
import { me, updateProfile } from "@/services/authService";

export default function ProfilePage() {
    const [user, setUser] = useState(null);
    const [form, setForm] = useState({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // ===== LOAD PROFILE =====
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await me();
                const data = res?.user || res;

                // 🔥 normalize dữ liệu (fix user_id -> id)
                const normalizedUser = {
                    ...data,
                    id: data.user_id,
                };

                setUser(normalizedUser);
                setForm(normalizedUser);
            } catch (err) {
                console.error(
                    "Load profile error:",
                    err?.response?.data || err.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    // ===== HANDLE INPUT =====
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    // ===== UPDATE PROFILE =====
    const handleUpdate = async () => {
        try {
            setSaving(true);

            const res = await updateProfile(form);
            const data = res?.user || form;

            const normalizedUser = {
                ...data,
                id: data.user_id || data.id,
            };

            setUser(normalizedUser);
            setForm(normalizedUser);

            alert("Cập nhật thành công!");
        } catch (err) {
            console.error(
                "Update error:",
                err?.response?.data || err.message
            );
            alert("Cập nhật thất bại!");
        } finally {
            setSaving(false);
        }
    };

    // ===== LOADING =====
    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center text-gray-500">
                Đang tải thông tin...
            </div>
        );
    }

    // ===== EMPTY =====
    if (!user) {
        return (
            <div className="h-screen flex items-center justify-center text-red-500">
                Không thể tải profile
            </div>
        );
    }

    return (
        <section className="min-h-screen bg-slate-50 py-10 px-4">
            <div className="mx-auto flex max-w-5xl flex-col gap-8">
                <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                    <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
                        <div className="flex items-center gap-5">
                            <div className="relative overflow-hidden rounded-full border border-slate-200 bg-slate-100">
                                <img
                                    src={
                                        user?.avatar
                                            ? `${process.env.NEXT_PUBLIC_IMG_URL}/users/${user.avatar}`
                                            : "/default-avatar.png"
                                    }
                                    alt="avatar"
                                    className="h-28 w-28 rounded-full object-cover"
                                />
                            </div>
                            <div>
                                <p className="text-sm uppercase tracking-[0.32em] text-slate-500">
                                    Hồ sơ của bạn
                                </p>
                                <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                                    {user?.fullname}
                                </h1>
                                <p className="mt-1 text-slate-600">
                                    @{user?.username}
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-3">
                            <div className="rounded-3xl bg-slate-50 px-5 py-4 text-center">
                                <p className="text-sm text-slate-500">ID</p>
                                <p className="mt-2 text-lg font-semibold text-slate-900">{user?.id}</p>
                            </div>
                            <div className="rounded-3xl bg-slate-50 px-5 py-4 text-center">
                                <p className="text-sm text-slate-500">Email</p>
                                <p className="mt-2 text-lg font-semibold text-slate-900">{user?.email}</p>
                            </div>
                            <div className="rounded-3xl bg-slate-50 px-5 py-4 text-center">
                                <p className="text-sm text-slate-500">SĐT</p>
                                <p className="mt-2 text-lg font-semibold text-slate-900">{user?.phone || "Chưa có"}</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                    <div className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm">
                        <div className="flex items-center justify-between gap-4 pb-6 border-b border-slate-200">
                            <div>
                                <p className="text-sm uppercase tracking-[0.32em] text-slate-500">
                                    Chỉnh sửa hồ sơ
                                </p>
                                <h2 className="mt-2 text-2xl font-semibold text-slate-900">
                                    Thông tin cá nhân
                                </h2>
                            </div>
                            <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
                                {saving ? "Đang lưu" : "Sẵn sàng chỉnh sửa"}
                            </span>
                        </div>

                        <div className="mt-8 grid gap-4 md:grid-cols-2">
                            <label className="grid gap-2 text-sm text-slate-700">
                                Họ tên
                                <input
                                    name="fullname"
                                    value={form.fullname || ""}
                                    onChange={handleChange}
                                    placeholder="Họ tên"
                                    className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                />
                            </label>

                            <label className="grid gap-2 text-sm text-slate-700">
                                Email
                                <input
                                    name="email"
                                    value={form.email || ""}
                                    onChange={handleChange}
                                    placeholder="Email"
                                    className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                />
                            </label>

                            <label className="grid gap-2 text-sm text-slate-700">
                                Số điện thoại
                                <input
                                    name="phone"
                                    value={form.phone || ""}
                                    onChange={handleChange}
                                    placeholder="Số điện thoại"
                                    className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                />
                            </label>

                            <label className="grid gap-2 text-sm text-slate-700">
                                Username
                                <input
                                    name="username"
                                    value={form.username || ""}
                                    onChange={handleChange}
                                    placeholder="Username"
                                    className="w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                />
                            </label>
                        </div>

                        <button
                            onClick={handleUpdate}
                            disabled={saving}
                            className="mt-8 inline-flex h-14 w-full items-center justify-center rounded-3xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
                        >
                            {saving ? "Đang lưu..." : "Cập nhật thông tin"}
                        </button>
                    </div>

                    <aside className="rounded-[32px] border border-slate-200 bg-slate-100 p-8 shadow-sm">
                        <h3 className="text-lg font-semibold text-slate-900">
                            Thông tin thêm
                        </h3>
                        <div className="mt-6 space-y-4 text-sm text-slate-700">
                            <div className="rounded-3xl bg-white p-4 shadow-sm">
                                <p className="text-slate-500">Trạng thái</p>
                                <p className="mt-2 font-semibold text-slate-900">Hoạt động</p>
                            </div>
                            <div className="rounded-3xl bg-white p-4 shadow-sm">
                                <p className="text-slate-500">Ngày tạo</p>
                                <p className="mt-2 font-semibold text-slate-900">{user?.created_at || "N/A"}</p>
                            </div>
                            <div className="rounded-3xl bg-white p-4 shadow-sm">
                                <p className="text-slate-500">Mã người dùng</p>
                                <p className="mt-2 font-semibold text-slate-900">{user?.id}</p>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
}