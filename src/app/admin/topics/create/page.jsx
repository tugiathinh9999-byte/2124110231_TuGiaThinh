"use client";

import { useState } from "react";
import { createTopic } from "@/services/topicService";
import { useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminTopicCreatePage() {
    const [formData, setFormData] = useState({
        name: "",
        alias: "",
        description: "",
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
        if (!formData.name.trim()) newErrors.name = "Tên topic không được để trống";
        if (!formData.alias.trim()) newErrors.alias = "Alias không được để trống";
        if (!formData.description.trim()) newErrors.description = "Mô tả không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await createTopic({
                name: formData.name,
                alias: formData.alias,
                description: formData.description,
                status: formData.status,
            });
            setSuccess("Tạo topic thành công!");
            setErrors({});
            router.push("/admin/topics");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi tạo topic" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Tạo mới topic</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Create Topic</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Tên topic</label>
                        {errors.name && <p className="text-sm text-red-600 mb-1">{errors.name}</p>}
                        <input
                            type="text"
                            name="name"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập tên topic"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Alias</label>
                        {errors.alias && <p className="text-sm text-red-600 mb-1">{errors.alias}</p>}
                        <input
                            type="text"
                            name="alias"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập alias URL"
                            value={formData.alias}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Mô tả</label>
                        {errors.description && <p className="text-sm text-red-600 mb-1">{errors.description}</p>}
                        <textarea
                            name="description"
                            rows={4}
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập mô tả topic"
                            value={formData.description}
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
                                { id: 0, name: "Không hoạt động" },
                            ]}
                            valueKey="id"
                            labelKey="name"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Đang lưu..." : "Lưu topic"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
