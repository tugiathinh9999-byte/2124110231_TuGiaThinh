"use client";
import ProductList from "@/components/shop/product/ProductList";
import { useState, useEffect } from "react";
import { getNewProducts, getBestSellerProducts, getRelatedProducts, } from "@/services/productService";

export default function Page() {
    const [newProducts, setNewProducts] = useState([]);
    const [bestsellProducts, setBestsellProducts] = useState([]);
    const [relatedProducts, setRelatedProducts] = useState([]);

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                // 👉 gọi song song cho nhanh
                const [newData, bestData, relatedData] = await Promise.all([
                    getNewProducts(),
                    getBestSellerProducts(),
                    getRelatedProducts(4), // ⚠️ tạm truyền id = 1
                ]);
                const data = await getBestSellerProducts(4);
                console.log(data);
                setNewProducts(newData || []);
                setBestsellProducts(bestData || []);
                setRelatedProducts(relatedData || []);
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
        <div className="w-full px-4 py-6 space-y-10">
            {/* Loading */}
            {loading && (
                <div className="text-center py-10">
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

            {/* Data */}
            {!loading && !errors.message && (
                <>
                    <ProductList
                        products={newProducts}
                        title="Sản Phẩm Mới"
                    />

                    <ProductList
                        products={bestsellProducts}
                        title="Sản Phẩm Bán Chạy"
                    />

                    <ProductList
                        products={relatedProducts}
                        title="Sản Phẩm Liên Quan"
                    />
                </>
            )}
        </div>
    );
}