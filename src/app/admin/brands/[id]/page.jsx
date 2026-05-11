"use client";

import { useState, useEffect } from "react";
import { getBrandById, updateBrand } from "@/services/brandService";
import { useParams, useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminBrandEditPage() {
    const { id } = useParams();
    const router = useRouter();

    const [formData, setFormData] = useState({
        brand_name: "",
        slug: "",
        status: 1,
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const brandRes = await getBrandById(id);
                const brand = brandRes.data || brandRes;
                setFormData({
                    brand_name: brand.brand_name || "",
                    slug: brand.slug || "",
                    status: brand.status ?? 1,
                });
            } catch (error) {
                setErrors({ message: error?.message || "Không tải được brand" });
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
        if (!formData.brand_name.trim()) newErrors.brand_name = "Tên brand không được để trống";
        if (!formData.slug.trim()) newErrors.slug = "Slug không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await updateBrand(id, {
                brand_name: formData.brand_name,
                slug: formData.slug,
                status: formData.status,
            });
            setSuccess("Cập nhật brand thành công!");
            setErrors({});
            router.push("/admin/brands");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi cập nhật brand" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa brand</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Edit Brand ={id}</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Tên brand</label>
                        {errors.brand_name && <p className="text-sm text-red-600 mb-1">{errors.brand_name}</p>}
                        <input
                            type="text"
                            name="brand_name"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập tên brand"
                            value={formData.brand_name}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Slug</label>
                        {errors.slug && <p className="text-sm text-red-600 mb-1">{errors.slug}</p>}
                        <input
                            type="text"
                            name="slug"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập slug URL"
                            value={formData.slug}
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

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => router.push("/admin/brands")}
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
