"use client";

import { useState, useEffect } from "react";
import { createCategory, getCategories } from "@/services/categoryService";
import { useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminCategoryCreatePage() {
    const [formData, setFormData] = useState({
        cat_name: "",
        alias: "",
        parent_id: 0,
        status: 1,
        trash: 0,
    });
    const [categories, setCategories] = useState([]);
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const data = await getCategories({ trash: 0, status: 1 });
                setCategories(data.data || data || []);
            } catch (error) {
                console.error(error);
            }
        };

        loadCategories();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: name === "status" || name === "parent_id" ? Number(value) : value,
        }));
        setSuccess("");
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.cat_name.trim()) newErrors.cat_name = "Tên danh mục không được để trống";
        if (!formData.alias.trim()) newErrors.alias = "Alias không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await createCategory({
                cat_name: formData.cat_name,
                alias: formData.alias,
                parent_id: formData.parent_id,
                status: formData.status,
            });
            setSuccess("Tạo category thành công!");
            setErrors({});
            router.push("/admin/categories");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi tạo category" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Tạo mới danh mục</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Create Category</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Tên danh mục</label>
                        {errors.cat_name && <p className="text-sm text-red-600 mb-1">{errors.cat_name}</p>}
                        <input
                            type="text"
                            name="cat_name"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập tên danh mục"
                            value={formData.cat_name}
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

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Danh mục cha</label>
                            <Select
                                name="parent_id"
                                value={formData.parent_id}
                                onChange={handleChange}
                                options={[{ cat_id: 0, cat_name: "Không có" }, ...categories]}
                                valueKey="cat_id"
                                labelKey="cat_name"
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

                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={loading}
                            className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? "Đang lưu..." : "Lưu danh mục"}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}
