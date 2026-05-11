"use client";

import { useState, useEffect } from "react";
import { getContactById, updateContact } from "@/services/contactService";
import { useParams, useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminContactEditPage() {
    const { id } = useParams();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
        status: 1,
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const contactRes = await getContactById(id);
                const contact = contactRes.data || contactRes;
                setFormData({
                    name: contact.title || contact.name || "",
                    email: contact.email || "",
                    phone: contact.phone || "",
                    message: contact.content || contact.message || "",
                    status: contact.status ?? 1,
                });
            } catch (error) {
                setErrors({ message: error?.message || "Không tải được liên hệ" });
            } finally {
                setLoading(false);
            }
        };

        if (id) loadData();
    }, [id]);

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
        if (!formData.name.trim()) newErrors.name = "Tên không được để trống";
        if (!formData.email.trim()) newErrors.email = "Email không được để trống";
        if (!formData.message.trim()) newErrors.message = "Nội dung không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await updateContact(id, {
                email: formData.email,
                title: formData.name,
                message: formData.message,
                phone: formData.phone,
                status: formData.status,
            });
            setSuccess("Cập nhật liên hệ thành công!");
            setErrors({});
            router.push("/admin/contacts");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi cập nhật liên hệ" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa liên hệ</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Edit Contact ={id}</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Tên</label>
                        {errors.name && <p className="text-sm text-red-600 mb-1">{errors.name}</p>}
                        <input
                            type="text"
                            name="name"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập tên"
                            value={formData.name}
                            onChange={handleChange}
                        />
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
                                placeholder="Nhập số điện thoại"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Nội dung</label>
                        <textarea
                            name="message"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập nội dung"
                            value={formData.message}
                            onChange={handleChange}
                            rows="5"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Trạng thái</label>
                        <Select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            options={[
                                { id: 1, name: "Mới" },
                                { id: 2, name: "Đang xử lý" },
                                { id: 0, name: "Đã xử lý" },
                            ]}
                            valueKey="id"
                            labelKey="name"
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => router.push("/admin/contacts")}
                            className="inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                        >
                            Quay lại
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Đang lưu..." : "Lưu thay đổi"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
