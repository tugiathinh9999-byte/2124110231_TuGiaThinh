"use client";

import { useState, useEffect } from "react";
import { getLinkById, updateLink } from "@/services/linkService";
import { useParams, useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminLinkEditPage() {
    const { id } = useParams();
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        url: "",
        position: 1,
        status: 1,
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const linkRes = await getLinkById(id);
                const link = linkRes.data || linkRes;
                setFormData({
                    name: link.name || "",
                    url: link.url || "",
                    position: link.position ?? 1,
                    status: link.status ?? 1,
                });
            } catch (error) {
                setErrors({ message: error?.message || "Không tải được link" });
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
            [name]: name === "position" || name === "status" ? Number(value) : value,
        }));
        setSuccess("");
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Tên link không được để trống";
        if (!formData.url.trim()) newErrors.url = "URL không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await updateLink(id, {
                name: formData.name,
                url: formData.url,
                position: formData.position,
                status: formData.status,
            });
            setSuccess("Cập nhật link thành công!");
            setErrors({});
            router.push("/admin/links");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi cập nhật link" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa link</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Edit Link ={id}</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Tên link</label>
                        {errors.name && <p className="text-sm text-red-600 mb-1">{errors.name}</p>}
                        <input
                            type="text"
                            name="name"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập tên link"
                            value={formData.name}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">URL</label>
                        {errors.url && <p className="text-sm text-red-600 mb-1">{errors.url}</p>}
                        <input
                            type="text"
                            name="url"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập URL"
                            value={formData.url}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Position</label>
                            <input
                                type="number"
                                name="position"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                value={formData.position}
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
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => router.push("/admin/links")}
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
