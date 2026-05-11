"use client";

import { useEffect, useState } from "react";
import {
    createContact,
    getContacts,
    updateContact,
    deleteContact,
} from "@/services/contactService";

export default function ContactPage() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");

    const [contacts, setContacts] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setSuccess("");
        setError("");

        try {
            await createContact(form);

            setSuccess("Gửi liên hệ thành công!");

            setForm({
                name: "",
                email: "",
                phone: "",
                message: "",
            });

            fetchContacts();
        } catch (err) {
            setError(
                err?.response?.data?.message ||
                "Gửi thất bại. Kiểm tra console!"
            );
        } finally {
            setLoading(false);
        }
    };

    const fetchContacts = async () => {
        try {
            const data = await getContacts();
            setContacts(data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm("Bạn chắc chắn muốn xóa?")) return;

        try {
            await deleteContact(id);
            fetchContacts();
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (item) => {
        setEditingId(item.contact_id);

        setEditForm({
            title: item.title,
            content: item.content,
            email: item.email,
            phone: item.phone,
        });
    };

    const handleUpdate = async () => {
        try {
            await updateContact(editingId, editForm);
            setEditingId(null);
            fetchContacts();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="bg-white border border-slate-200 rounded-3xl shadow-sm p-8">
                    <div className="mb-8 text-center">
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-500">
                            Liên hệ
                        </p>
                        <h1 className="mt-3 text-3xl font-semibold text-slate-900">
                            Gửi phản hồi cho chúng tôi
                        </h1>
                        <p className="mt-2 text-slate-600">
                            Chúng tôi luôn sẵn sàng hỗ trợ và trả lời các câu hỏi của bạn.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="grid gap-4 md:grid-cols-2">
                            <label className="grid gap-2 text-sm text-slate-700">
                                Họ tên
                                <input
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    placeholder="Nguyễn Văn A"
                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                />
                            </label>

                            <label className="grid gap-2 text-sm text-slate-700">
                                Email
                                <input
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    placeholder="email@example.com"
                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                />
                            </label>
                        </div>

                        <label className="grid gap-2 text-sm text-slate-700">
                            Số điện thoại
                            <input
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="0123 456 789"
                                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                            />
                        </label>

                        <label className="grid gap-2 text-sm text-slate-700">
                            Nội dung
                            <textarea
                                name="message"
                                value={form.message}
                                onChange={handleChange}
                                placeholder="Nhập nội dung cần liên hệ"
                                rows={5}
                                className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200 resize-none"
                            />
                        </label>

                        {success && (
                            <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                                {success}
                            </p>
                        )}

                        {error && (
                            <p className="rounded-2xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            className="inline-flex h-12 w-full items-center justify-center rounded-2xl bg-blue-600 px-6 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                        >
                            {loading ? "Đang gửi..." : "Gửi liên hệ"}
                        </button>
                    </form>
                </section>

                <section className="space-y-6">
                    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-500">
                            Danh sách liên hệ
                        </p>
                        <h2 className="mt-3 text-2xl font-semibold text-slate-900">
                            Các yêu cầu đã gửi
                        </h2>
                        <p className="mt-2 text-sm text-slate-600">
                            Quản lý và cập nhật liên hệ trong hệ thống của bạn.
                        </p>
                    </div>

                    <div className="grid gap-5">
                        {contacts.length === 0 ? (
                            <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                                Chưa có yêu cầu liên hệ nào.
                            </div>
                        ) : (
                            contacts.map((item) => (
                                <div
                                    key={item.contact_id}
                                    className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    {editingId === item.contact_id ? (
                                        <div className="space-y-4">
                                            <label className="grid gap-2 text-sm text-slate-700">
                                                Tiêu đề
                                                <input
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200"
                                                    value={editForm.title}
                                                    onChange={(e) =>
                                                        setEditForm({
                                                            ...editForm,
                                                            title: e.target.value,
                                                        })
                                                    }
                                                />
                                            </label>

                                            <label className="grid gap-2 text-sm text-slate-700">
                                                Nội dung
                                                <textarea
                                                    className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-200 resize-none"
                                                    value={editForm.content}
                                                    onChange={(e) =>
                                                        setEditForm({
                                                            ...editForm,
                                                            content: e.target.value,
                                                        })
                                                    }
                                                    rows={4}
                                                />
                                            </label>

                                            <div className="flex flex-col gap-3 sm:flex-row">
                                                <button
                                                    type="button"
                                                    onClick={handleUpdate}
                                                    className="inline-flex items-center justify-center rounded-2xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                                                >
                                                    Lưu thay đổi
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setEditingId(null)}
                                                    className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
                                                >
                                                    Hủy
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="space-y-2 text-sm text-slate-700">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold text-slate-900">Email:</span>
                                                    <span>{item.email}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-semibold text-slate-900">Tiêu đề:</span>
                                                    <span>{item.title}</span>
                                                </div>
                                                <p className="text-slate-600">{item.content}</p>
                                            </div>

                                            <div className="mt-5 flex flex-wrap gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handleEdit(item)}
                                                    className="rounded-2xl bg-amber-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-600"
                                                >
                                                    Sửa
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDelete(item.contact_id)}
                                                    className="rounded-2xl bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
                                                >
                                                    Xóa
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}