"use client";

import AdminTable from "@/components/admin/table/AdminTable";
import { useState, useEffect } from "react";
import { deleteOrder, getOrders } from "@/services/orderService";
import { useRouter } from "next/navigation";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

const columns = [
    { key: "order_id", label: "ID" },
    { key: "user_id", label: "User ID" },
    { key: "total", label: "Total" },
    { key: "status", label: "Status" },
];

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        trash: 0,
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState("");

    const router = useRouter();

    const handleDelete = async (order) => {
        const confirmDelete = window.confirm(
            `Bạn có chắc muốn xóa đơn hàng #${order.order_id} không?`
        );
        if (!confirmDelete) return;

        try {
            setLoading(true);
            setErrors({});
            setSuccess("");
            await deleteOrder(order.order_id);
            setSuccess("Xóa đơn hàng thành công!");
        } catch (error) {
            setErrors({ message: "Xóa thất bại!" });
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (order) => {
        router.push(`/admin/orders/${order.order_id}`);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getOrders(params);
                setOrders(data.data || data || []);
                setTotalPages(data.totalPage || 0);
            } catch (e) {
                setErrors({ message: e.message || "Lỗi tải dữ liệu" });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [params]);

    return (
        <div className="space-y-6">
            <div className="space-y-4">
                <h1 className="text-2xl font-semibold text-gray-800 text-center">
                    Admin Orders
                </h1>
                <Link
                    href="/admin/orders/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition w-fit"
                >
                    Create Order
                </Link>

                {success ? <p className="text-green-500">{success}</p> : null}
                {errors.message ? <p className="text-red-500">{errors.message}</p> : null}
            </div>

            <div className="bg-white rounded-xl shadow border border-gray-200 p-4">
                <AdminTable
                    columns={columns}
                    data={orders}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
                <Pagination
                    totalPages={totalPages}
                    params={params}
                    onChangeParams={setParams}
                />
            </div>
        </div>
    );
}
