"use client";

import { useState } from "react";
import { createUser } from "@/services/userService";
import { useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminUserCreatePage() {
    const [formData, setFormData] = useState({
        username: "",
        fullname: "",
        email: "",
        phone: "",
        password: "",
        status: 1,
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "status" ? Number(value) : value,
        }));
        setSuccess("");
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.username.trim()) newErrors.username = "Username không được để trống";
        if (!formData.fullname.trim()) newErrors.fullname = "Fullname không được để trống";
        if (!formData.email.trim()) newErrors.email = "Email không được để trống";
        if (!formData.password.trim()) newErrors.password = "Password không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await createUser(formData);
            setSuccess("Tạo người dùng thành công!");
            setErrors({});
            router.push("/admin/users");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi tạo người dùng" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Tạo mới người dùng</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Create User</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Username</label>
                            {errors.username && <p className="text-sm text-red-600 mb-1">{errors.username}</p>}
                            <input
                                type="text"
                                name="username"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập username"
                                value={formData.username}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Fullname</label>
                            {errors.fullname && <p className="text-sm text-red-600 mb-1">{errors.fullname}</p>}
                            <input
                                type="text"
                                name="fullname"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập fullname"
                                value={formData.fullname}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Email</label>
                            {errors.email && <p className="text-sm text-red-600 mb-1">{errors.email}</p>}
                            <input
                                type="email"
                                name="email"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Phone</label>
                            <input
                                type="text"
                                name="phone"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Password</label>
                            {errors.password && <p className="text-sm text-red-600 mb-1">{errors.password}</p>}
                            <input
                                type="password"
                                name="password"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập mật khẩu"
                                value={formData.password}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Trạng thái</label>
                            <Select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                options={[
                                    { id: 1, name: "Hoạt động" },
                                    { id: 0, name: "Khóa" },
                                ]}
                                valueKey="id"
                                labelKey="name"
                            />
                        </div>
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Đang lưu..." : "Lưu người dùng"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
