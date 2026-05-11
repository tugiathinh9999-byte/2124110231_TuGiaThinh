"use client";
import AdminTable from "@/components/admin/table/AdminTable";
import { useState, useEffect } from "react";
import { deleteProduct, getProducts } from "@/services/productService";
import { useRouter } from "next/navigation";
import Pagination from "@/components/common/Pagination";
import Link from "next/link";

const columns = [
    { key: "product_id", label: "ID" },
    { key: "product_name", label: "Product Name" },
    { key: "price", label: "Price" },
    { key: "status", label: "Status" },
];

export default function AdminProductsPage() {
    const [products, setProducts] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [params, setParams] = useState({
        page: 1,
        limit: 10,
        trash: 0,
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const [success, setSuccess] = useState("");
    const handleDelete = async (product) => {
        const confirmDelete = window.confirm(
            `Bạn có chắc muốn xóa "${product.product_name}" không?`
        );
        if (!confirmDelete) return;
        try {
            setLoading(true);
            setErrors({});
            setSuccess("");
            await deleteProduct(product.product_id);
            setSuccess("Xóa sản phẩm thành công!");
        } catch (error) {
            setErrors({
                message: "Xóa thất bại!",
            });
        } finally {
            setLoading(false);
        }
    };

    const router = useRouter();
    const handleEdit = (product) => {
        router.push(`/admin/products/${product.product_id}`);
    };

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const data = await getProducts(params);

                setProducts(data.data);
                setTotalPages(data.totalPage); // ✅ FIX Ở ĐÂY

            } catch (e) {
                setErrors({ message: e.data });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [params]);

    return (
        <div className="space-y-6">

            {/* Title */}
            <div className="space-y-4">
                <h1 className="text-2xl font-semibold text-gray-800 text-center">
                    Admin Products
                </h1>
                <Link
                    href="/admin/products/create"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition w-fit"
                >
                    Create Product
                </Link>

                {success ? <p className="text-green-500">{success}</p> : ""}
                {errors ? <p className="text-red-500">{errors.message}</p> : ""}


            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow border border-gray-200 p-4">
                <AdminTable columns={columns} data={products} onEdit={handleEdit} onDelete={handleDelete} />
                <Pagination totalPages={totalPages} params={params} onChangeParams={setParams} />
            </div>

        </div>
    );
}