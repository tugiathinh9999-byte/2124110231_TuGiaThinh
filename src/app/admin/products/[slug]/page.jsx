"use client";
import { useState, useEffect } from "react";
import { validateProduct, isEmpty } from "@/utils/validator";
import { getProductById, updateProduct } from "@/services/productService";
import { getCategories } from "@/services/categoryService";
import { getBrands } from "@/services/brandService";
import CategorySelect from "@/components/common/CategorySelect";
import BrandSelect from '@/components/common/BrandSelect';
import { useParams } from "next/navigation";

/**
 * CreateForm component
 */

const EditForm = (props) => {
    const { slug } = useParams();
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [categories, setCategories] = useState([]);
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        product_name: "",
        alias: "",
        cat_id: 1,
        brand_id: 1,
        detail: "",
        price: 200,
        sale_price: "",
        image: null,
        launch_date: "",
        tag: "",
        summary: "",
        status: 1,
        trash: 0,
        view: 50
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getProductById(slug);
                if (!data) {
                    setErrors({ message: "Không tìm thấy sản phẩm" });
                    return;
                }
                setFormData({
                    product_name: data?.product_name ?? "",
                    alias: data?.alias ?? "",
                    cat_id: data?.cat_id ?? "",
                    brand_id: data?.brand_id ?? "",
                    detail: data?.detail ?? "",
                    price: data?.price ?? "",
                    sale_price: data?.sale_price ?? "",
                    image: data?.image ?? null,
                    launch_date: data?.launch_date
                        ? new Date(data.launch_date).toISOString().slice(0, 16)
                        : "",
                    tag: data?.tag ?? "",
                    summary: data?.summary ?? "",
                    status: data?.status ?? 1,
                    trash: data?.trash ?? 0,
                    view: data?.view ?? 0
                });
            }
            catch (e) {
                console.log("ERROR:", e); // debug

                setErrors({
                    message: e?.response?.data?.error || e?.message || "Có lỗi xảy ra"
                });
            }
            finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [slug]);
    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        let newValue = value;
        // file input
        if (type === "file") {
            newValue = files ? files[0] : null;
        }
        // checkbox → 0 | 1
        else if (type === "checkbox") {
            newValue = checked ? 1 : 0;
        }
        // number → convert sang number
        if (type === "number") {
            newValue = value === "" ? "" : Number(value);
        }
        setFormData(prev => ({
            ...prev,
            [name]: newValue
        }));
        // Clear success message when user starts editing
        if (success) setSuccess("");
    };
    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccess("");

        const validateErrors = validateProduct(formData);
        setErrors(validateErrors);
        if (!isEmpty(validateErrors)) return;

        const payload = {
            product_name: formData.product_name,
            alias: formData.alias,
            cat_id: formData.cat_id === "" ? null : Number(formData.cat_id),
            brand_id: formData.brand_id === "" ? null : Number(formData.brand_id),
            detail: formData.detail,
            summary: formData.summary,
            price: formData.price === "" ? null : Number(formData.price),
            sale_price: formData.sale_price === "" ? null : Number(formData.sale_price),
            status: formData.status,
            trash: formData.trash,
            view: formData.view,
            launch_date: formData.launch_date,
            tag: formData.tag,
        };

        try {
            setLoading(true);

            let res;

            // ✅ nếu có upload ảnh
            if (formData.image instanceof File) {
                const formDataPayload = new FormData();

                Object.entries(payload).forEach(([key, value]) => {
                    if (value !== null && value !== undefined) {
                        formDataPayload.append(key, value);
                    }
                });

                formDataPayload.append("image", formData.image);

                res = await updateProduct(Number(slug), formDataPayload, true);
            }
            // ✅ nếu KHÔNG upload ảnh
            else {
                res = await updateProduct(Number(slug), payload);
            }

            console.log("UPDATE SUCCESS:", res);
            setSuccess("Cập nhật thành công!");
            setErrors({});
        } catch (error) {
            console.error("UPDATE ERROR:", error);

            setErrors({
                message: error?.message || "Lỗi cập nhật"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-5xl mx-auto mt-8 px-4 sm:px-6">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa sản phẩm</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Cập Nhật Sản Phẩm = {slug} </h1>

                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">

                    {success && <p style={{ color: "green" }}>{success}</p>}
                    {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
                    <div className="space-y-5">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Tên sản phẩm</label>
                            {errors.product_name && <p style={{ color: "red" }}>{errors.product_name}</p>}
                            <input
                                type="text"
                                name="product_name"
                                required
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập tên sản phẩm"
                                value={formData.product_name ?? ""}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-slate-700">Alias</label>
                            {errors.alias && <p style={{ color: "red" }}>{errors.alias}</p>}
                            <input
                                type="text"
                                name="alias"
                                className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                placeholder="Nhập alias URL"
                                value={formData.alias ?? ""}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                            {/* Danh mục */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">
                                    Danh mục
                                </label>


                                {errors.cat_id && (<p className="text-red-500 text-sm mb-1">{errors.cat_id}</p>)}

                                <CategorySelect name="cat_id" value={formData.cat_id ?? 1} onChange={handleChange} />

                            </div>

                            {/* Thương hiệu */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">
                                    Thương hiệu
                                </label>

                                {errors.brand_id && (<p className="text-red-500 text-sm mb-1">{errors.brand_id}</p>)}

                                <BrandSelect name="brand_id" value={formData.brand_id ?? 1} onChange={handleChange} />
                            </div>

                        </div>

                        <div className="grid grid-cols-1 gap-4">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Mô tả ngắn</label>
                                {errors.summary && <p style={{ color: "red" }}>{errors.summary}</p>}
                                <input
                                    type="text"
                                    name="summary"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    placeholder="Nhập mô tả ngắn"
                                    value={formData.summary ?? ""}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Mô tả chi tiết</label>
                                {errors.detail && <p style={{ color: "red" }}>{errors.detail}</p>}
                                <textarea
                                    name="detail"
                                    rows="5"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    placeholder="Nhập chi tiết sản phẩm"
                                    value={formData.detail ?? ""}
                                    onChange={handleChange}
                                ></textarea>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Giá</label>
                                {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
                                <input
                                    type="number"
                                    name="price"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    placeholder="Nhập giá"
                                    value={formData.price ?? 200}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Giá khuyến mãi</label>
                                {errors.sale_price && <p style={{ color: "red" }}>{errors.sale_price}</p>}
                                <input
                                    type="number"
                                    name="sale_price"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    placeholder="Nhập giá khuyến mãi"
                                    value={formData.sale_price ?? ""}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Hình ảnh</label>
                                {errors.image && <p style={{ color: "red" }}>{errors.image}</p>}
                                <input
                                    type="file"
                                    name="image"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    onChange={handleChange}
                                />
                                <p className="mt-2 text-sm text-slate-500">Ảnh hiện tại: s24-ultra.jpg</p>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Ngày ra mắt</label>
                                {errors.launch_date && <p style={{ color: "red" }}>{errors.launch_date}</p>}
                                <input
                                    type="datetime-local"
                                    name="launch_date"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    value={formData.launch_date ?? ""}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Trash</label>
                                {errors.trash && <p style={{ color: "red" }}>{errors.trash}</p>}
                                <select
                                    name="trash"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    value={formData.trash ?? 0}
                                    onChange={handleChange}
                                >
                                    <option value="0">Chưa xóa</option>
                                    <option value="1">Đã xóa</option>
                                </select>
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Trạng thái</label>
                                {errors.status && <p style={{ color: "red" }}>{errors.status}</p>}
                                <select
                                    name="status"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    value={formData.status ?? 1}
                                    onChange={handleChange}
                                >
                                    <option value="1">Hiển thị</option>
                                    <option value="0">Ẩn</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Tag</label>
                                {errors.tag && <p style={{ color: "red" }}>{errors.tag}</p>}
                                <input
                                    type="text"
                                    name="tag"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    placeholder="sam sung, galaxy, android"
                                    value={formData.tag ?? ""}
                                    onChange={handleChange}
                                />
                            </div>

                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">Lượt xem</label>
                                {errors.view && <p style={{ color: "red" }}>{errors.view}</p>}
                                <input
                                    type="number"
                                    name="view"
                                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                    value={formData.view ?? 50}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-2xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:bg-blue-700"
                        disabled={loading}>
                        {loading ? "Đang xử lý..." : "Cập nhật sản phẩm"}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default EditForm;
