"use client";
import { useState, useEffect } from "react";
import { validateProduct, isEmpty } from "@/utils/validator";
import { createProduct } from "@/services/productService";
import { getCategories } from "@/services/categoryService";
import { getBrands } from "@/services/brandService";
import CategorySelect from "@/components/common/CategorySelect";
import BrandSelect from '@/components/common/BrandSelect';
import UploadSingleFile from "@/components/common/UploadSingleFile";
/**
 * CreateForm component
 */

const CreateForm = (props) => {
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
                const [categoriesRes, brandsRes] = await Promise.all([
                    getCategories(),
                    getBrands(),
                ]);
                // console.log("Categories từ API:", categoriesRes);
                // console.log("Brands từ API:", brandsRes);
                setCategories(categoriesRes);
                setBrands(brandsRes);
            } catch (error) {
                // console.error("Lỗi khi tải danh mục hoặc thương hiệu:", error);
            }
        };
        fetchData();
    }, []);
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

            // 🔥 QUAN TRỌNG
            image: formData.image
        };

        try {
            setLoading(true);

            const res = await createProduct(payload);

            setSuccess("Sản phẩm đã được tạo thành công!");
            setErrors({});

        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };
    const handleUploadSuccess = (fileName) => {
        setFormData((prev) => ({
            ...prev,
            image: fileName
        }));
    };
    return (
        <section className="max-w-5xl mx-auto mt-8 px-4 sm:px-6">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa sản phẩm</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Thêm sản phẩm mới</h1>
                    <p className="mt-2 text-slate-600">Nhập thông tin chi tiết và lưu sản phẩm để cập nhật vào hệ thống.</p>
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
                                value={formData.product_name}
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
                                value={formData.alias}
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

                                <CategorySelect name="cat_id" value={formData.cat_id} onChange={handleChange} />

                            </div>

                            {/* Thương hiệu */}
                            <div>
                                <label className="block mb-2 text-sm font-medium text-slate-700">
                                    Thương hiệu
                                </label>

                                {errors.brand_id && (<p className="text-red-500 text-sm mb-1">{errors.brand_id}</p>)}

                                <BrandSelect name="brand_id" value={formData.brand_id} onChange={handleChange} />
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
                                    value={formData.summary}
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
                                    value={formData.detail}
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
                                    value={formData.price}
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
                                    value={formData.sale_price}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

                            {/* Hình ảnh */}
                            <div className="sm:col-span-2">
                                <label className="block mb-2 text-sm font-medium text-slate-700">
                                    Hình ảnh
                                </label>

                                {errors.image && (
                                    <p className="text-red-500 text-sm mb-2">{errors.image}</p>
                                )}
                                <input
                                    type="text"
                                    value={formData.image || ""}
                                    readOnly
                                    placeholder="Chọn ảnh..."
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />


                            </div>

                            {/* UploadSingleFile nằm giữa */}
                            <div className="sm:col-span-2 flex justify-center">
                                <UploadSingleFile onUploadSuccess={handleUploadSuccess} />
                            </div>

                            {/* Ngày ra mắt */}
                            <div className="sm:col-span-2">
                                <label className="block mb-2 text-sm font-medium text-slate-700">
                                    Ngày ra mắt
                                </label>

                                <input
                                    type="datetime-local"
                                    name="launch_date"
                                    className="w-full rounded-xl border border-slate-300 px-4 py-3"
                                    value={formData.launch_date || ""}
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
                                    value={formData.trash}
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
                                    value={formData.status}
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
                                    value={formData.tag}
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
                                    value={formData.view}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full rounded-2xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-sm shadow-blue-500/20 transition hover:bg-blue-700"
                        disabled={loading}>
                        {loading ? "Đang xử lý..." : "Tạo sản phẩm"}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default CreateForm;
