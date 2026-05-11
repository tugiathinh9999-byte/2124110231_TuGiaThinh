"use client";

import AdminTable from "@/components/admin/table/AdminTable";
import { useState, useEffect } from "react";
import { deleteCategory, getCategories } from "@/services/categoryService";
import { useRouter } from "next/navigation";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

const columns = [
    { key: "cat_id", label: "ID" },
    { key: "cat_name", label: "Category Name" },
    { key: "alias", label: "Alias" },
    { key: "status", label: "Status" },
];

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState([]);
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

    const handleDelete = async (category) => {
        const confirmDelete = window.confirm(
            `Bạn có chắc muốn xóa "${category.cat_name}" không?`
        );
        if (!confirmDelete) return;

        try {
            setLoading(true);
            setErrors({});
            setSuccess("");
            await deleteCategory(category.cat_id);
            setSuccess("Xóa category thành công!");
        } catch (error) {
            setErrors({ message: "Xóa thất bại!" });
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (category) => {
        router.push(`/admin/categories/${category.cat_id}`);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getCategories(params);
                setCategories(data.data || data || []);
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
                    Admin Categories
                </h1>
                <Link
                    href="/admin/categories/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition w-fit"
                >
                    Create Category
                </Link>

                {success ? <p className="text-green-500">{success}</p> : null}
                {errors.message ? <p className="text-red-500">{errors.message}</p> : null}
            </div>

            <div className="bg-white rounded-xl shadow border border-gray-200 p-4">
                <AdminTable
                    columns={columns}
                    data={categories}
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
