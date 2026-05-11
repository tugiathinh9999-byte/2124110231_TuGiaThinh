"use client";
import Loading from "@/components/common/Loading";
import ProductDetail from "@/components/shop/product/ProductDetail";
import { product } from "@/data/products";
import { getProductById } from "@/services/productService";
import { useState, useEffect } from "react";
import { use } from "react";

export default function ProductDetailPage({ params }) {
    const { id } = use(params);
    const [product, setProduct] = useState({});

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const data = await getProductById(id);
                setProduct(data);
            } catch (e) {
                console.error(e);
                setErrors({ message: e.message || "Lỗi tải dữ liệu" });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

            {/* Title */}
            <h1 className="text-2xl font-bold text-center text-gray-800">
                Products {id}
            </h1>

            {/* Loading text */}
            {loading && (
                <div className="text-center py-6">
                    <p className="text-gray-500 animate-pulse">
                        Đang tải sản phẩm...
                    </p>
                </div>
            )}

            {/* Error */}
            {errors.message && (
                <div className="text-center">
                    <p className="inline-block px-4 py-2 text-sm text-red-600 bg-red-50 rounded-md">
                        {errors.message}
                    </p>
                </div>
            )}

            {/* Content */}
            <div className="bg-white rounded-xl shadow-md p-6">

                {loading ? (
                    <div className="flex justify-center">
                        <Loading />
                    </div>
                ) : (
                    <ProductDetail product={product} />
                )}

            </div>

        </div>
    );
}