"use client";

import AdminTable from "@/components/admin/table/AdminTable";
import { useState, useEffect } from "react";
import { deleteBrand, getBrands } from "@/services/brandService";
import { useRouter } from "next/navigation";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

const columns = [
    { key: "brand_id", label: "ID" },
    { key: "brand_name", label: "Brand Name" },
    { key: "slug", label: "Slug" },
    { key: "status", label: "Status" },
];

export default function AdminBrandsPage() {
    const [brands, setBrands] = useState([]);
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

    const handleDelete = async (brand) => {
        const confirmDelete = window.confirm(
            `Bạn có chắc muốn xóa "${brand.brand_name}" không?`
        );
        if (!confirmDelete) return;

        try {
            setLoading(true);
            setErrors({});
            setSuccess("");
            await deleteBrand(brand.brand_id);
            setSuccess("Xóa brand thành công!");
        } catch (error) {
            setErrors({ message: "Xóa thất bại!" });
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (brand) => {
        router.push(`/admin/brands/${brand.brand_id}`);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getBrands(params);
                setBrands(data.data || data || []);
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
                    Admin Brands
                </h1>
                <Link
                    href="/admin/brands/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition w-fit"
                >
                    Create Brand
                </Link>

                {success ? <p className="text-green-500">{success}</p> : null}
                {errors.message ? <p className="text-red-500">{errors.message}</p> : null}
            </div>

            <div className="bg-white rounded-xl shadow border border-gray-200 p-4">
                <AdminTable
                    columns={columns}
                    data={brands}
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
