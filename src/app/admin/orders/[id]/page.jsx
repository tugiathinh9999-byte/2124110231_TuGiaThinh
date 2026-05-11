"use client";

import { useState, useEffect } from "react";
import { getOrderById, updateOrder } from "@/services/orderService";
import { useParams, useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminOrderEditPage() {
    const { id } = useParams();
    const router = useRouter();

    const [formData, setFormData] = useState({
        user_id: "",
        total: "",
        status: 1,
        description: "",
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const orderRes = await getOrderById(id);
                const order = orderRes.data || orderRes;
                setFormData({
                    user_id: order.user_id || "",
                    total: order.total || "",
                    status: order.status ?? 1,
                    description: order.description || "",
                });
            } catch (error) {
                setErrors({ message: error?.message || "Không tải được đơn hàng" });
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
            [name]: name === "status" || name === "user_id" || name === "total" ? Number(value) : value,
        }));
        setSuccess("");
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.user_id) newErrors.user_id = "User ID không được để trống";
        if (!formData.total) newErrors.total = "Tổng tiền không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            await updateOrder(id, {
                user_id: formData.user_id,
                total: formData.total,
                status: formData.status,
                description: formData.description,
            });
            setSuccess("Cập nhật đơn hàng thành công!");
            setErrors({});
            router.push("/admin/orders");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi cập nhật đơn hàng" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa đơn hàng</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Edit Order ={id}</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">User ID</label>
                            {errors.user_id && <p className="text-sm text-red-600 mb-1">{errors.user_id}</p>}
                            <input
                                type="number"
                                name="user_id"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập User ID"
                                value={formData.user_id}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Tổng tiền</label>
                            {errors.total && <p className="text-sm text-red-600 mb-1">{errors.total}</p>}
                            <input
                                type="number"
                                name="total"
                                step="0.01"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập tổng tiền"
                                value={formData.total}
                                onChange={handleChange}
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Trạng thái</label>
                        <Select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            options={[
                                { id: 0, name: "Chưa xác nhận" },
                                { id: 1, name: "Đã xác nhận" },
                                { id: 2, name: "Đang giao" },
                                { id: 3, name: "Hoàn thành" },
                            ]}
                            valueKey="id"
                            labelKey="name"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Ghi chú</label>
                        <textarea
                            name="description"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập ghi chú đơn hàng"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                        />
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => router.push("/admin/orders")}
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
