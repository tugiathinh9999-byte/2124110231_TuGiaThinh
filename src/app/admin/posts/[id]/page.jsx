"use client";

import { useState, useEffect } from "react";
import { getPostById, updatePost } from "@/services/postService";
import { useParams, useRouter } from "next/navigation";
import Select from "@/components/common/Select";

export default function AdminPostEditPage() {
    const { id } = useParams();
    const router = useRouter();

    const [formData, setFormData] = useState({
        title: "",
        content: "",
        image: null,
        status: 1,
    });
    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const postRes = await getPostById(id);
                const post = postRes.data || postRes;
                setFormData({
                    title: post.title || "",
                    content: post.content || "",
                    image: null,
                    status: post.status ?? 1,
                });
            } catch (error) {
                setErrors({ message: error?.message || "Không tải được bài viết" });
            } finally {
                setLoading(false);
            }
        };

        if (id) loadData();
    }, [id]);

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        if (type === "file") {
            setFormData((prev) => ({
                ...prev,
                [name]: files ? files[0] : null,
            }));
        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: name === "status" ? Number(value) : value,
            }));
        }
        setSuccess("");
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = "Tiêu đề không được để trống";
        if (!formData.content.trim()) newErrors.content = "Nội dung không được để trống";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        setErrors(newErrors);
        if (Object.keys(newErrors).length) return;

        try {
            setLoading(true);
            let payload;
            let isFormData = false;

            if (formData.image instanceof File) {
                payload = new FormData();
                payload.append("title", formData.title);
                payload.append("content", formData.content);
                payload.append("status", formData.status);
                payload.append("image", formData.image);
                isFormData = true;
            } else {
                payload = {
                    title: formData.title,
                    content: formData.content,
                    status: formData.status,
                };
            }

            await updatePost(id, payload, isFormData);
            setSuccess("Cập nhật bài viết thành công!");
            setErrors({});
            router.push("/admin/posts");
        } catch (error) {
            setErrors({ message: error?.message || "Lỗi cập nhật bài viết" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="max-w-4xl mx-auto px-4 py-8">
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                <div className="px-8 py-6 border-b border-slate-200">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Chỉnh sửa bài viết</p>
                    <h1 className="mt-3 text-3xl font-semibold text-slate-900">Edit Post ={id}</h1>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 px-8 py-8">
                    {success && <p className="text-green-600">{success}</p>}
                    {errors.message && <p className="text-red-600">{errors.message}</p>}

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Tiêu đề</label>
                        {errors.title && <p className="text-sm text-red-600 mb-1">{errors.title}</p>}
                        <input
                            type="text"
                            name="title"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập tiêu đề bài viết"
                            value={formData.title}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Nội dung</label>
                        {errors.content && <p className="text-sm text-red-600 mb-1">{errors.content}</p>}
                        <textarea
                            name="content"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            placeholder="Nhập nội dung bài viết"
                            value={formData.content}
                            onChange={handleChange}
                            rows="8"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 text-sm font-medium text-slate-700">Hình ảnh</label>
                        <input
                            type="file"
                            name="image"
                            accept="image/*"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500 focus:bg-white"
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
                            onClick={() => router.push("/admin/posts")}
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
