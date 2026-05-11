"use client";

import Link from "next/link";

const cards = [
    {
        title: "Users",
        desc: "Quản lý người dùng và quyền truy cập",
        href: "/admin/users",
        icon: "👤",
    },
    {
        title: "Products",
        desc: "Quản lý sản phẩm và chi tiết bán hàng",
        href: "/admin/products",
        icon: "📦",
    },
    {
        title: "Orders",
        desc: "Theo dõi đơn hàng và trạng thái giao dịch",
        href: "/admin/orders",
        icon: "🛒",
    },
    {
        title: "Categories",
        desc: "Quản lý danh mục sản phẩm và phân loại",
        href: "/admin/categories",
        icon: "🗂️",
    },
    {
        title: "Brands",
        desc: "Quản lý thương hiệu và nhãn hiệu",
        href: "/admin/brands",
        icon: "🏷️",
    },
    {
        title: "Posts",
        desc: "Quản lý nội dung blog và tin tức",
        href: "/admin/posts",
        icon: "✍️",
    },
    {
        title: "Topics",
        desc: "Quản lý chủ đề nội dung",
        href: "/admin/topics",
        icon: "🧭",
    },
    {
        title: "Contacts",
        desc: "Xem và xử lý liên hệ từ khách hàng",
        href: "/admin/contacts",
        icon: "📬",
    },
    {
        title: "Links",
        desc: "Quản lý đường dẫn và liên kết nhanh",
        href: "/admin/links",
        icon: "🔗",
    },
];

export default function AdminDashboardPage() {
    return (
        <section className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Admin Dashboard</p>
                        <h1 className="mt-3 text-4xl font-semibold text-slate-900">Chào mừng trở lại</h1>
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                            Quản lý tất cả nội dung, người dùng, đơn hàng và cấu hình website tại một nơi.
                        </p>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 md:auto-cols-max md:grid-flow-col">
                        <Link
                            href="/admin/users"
                            className="inline-flex items-center justify-center rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
                        >
                            Quản lý Users
                        </Link>
                        <Link
                            href="/admin/orders"
                            className="inline-flex items-center justify-center rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                        >
                            Xem Orders
                        </Link>
                    </div>
                </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {cards.map((card) => (
                    <Link
                        key={card.title}
                        href={card.href}
                        className="group rounded-3xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-2xl transition group-hover:bg-slate-200">
                            {card.icon}
                        </div>
                        <h2 className="mt-5 text-xl font-semibold text-slate-900">{card.title}</h2>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{card.desc}</p>
                        <span className="mt-6 inline-flex items-center text-sm font-semibold text-slate-700 transition group-hover:text-slate-900">
                            Mở bảng điều khiển
                            <span className="ml-2">→</span>
                        </span>
                    </Link>
                ))}
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Tổng quan</p>
                    <h3 className="mt-4 text-3xl font-semibold text-slate-900">Theo dõi nhanh</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                        Kiểm tra số liệu và điều hướng nhanh đến các phần quan trọng của hệ thống quản trị.
                    </p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Hướng dẫn</p>
                    <ul className="mt-4 space-y-3 text-sm text-slate-600">
                        <li>• Kiểm tra danh sách đơn hàng mới.</li>
                        <li>• Cập nhật danh mục, thương hiệu và sản phẩm.</li>
                        <li>• Kiểm soát nội dung bài viết và liên hệ.</li>
                    </ul>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">Mẹo</p>
                    <p className="mt-4 text-sm leading-6 text-slate-600">
                        Sử dụng menu bên trái để điều hướng nhanh hoặc bấm vào các ô trên dashboard để vào trực tiếp từng tính năng.
                    </p>
                </div>
            </div>
        </section>
    );
}
