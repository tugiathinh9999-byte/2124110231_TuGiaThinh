"use client";

import ProductList from "@/components/shop/product/ProductList";
import CategoryMenu from "@/components/shop/product/CategoryMenu";
import Search from "@/components/shop/product/Search";
import FilterProduct from "@/components/shop/product/FilterProduct";
import Pagination from "@/components/common/Pagination";
import { getProducts } from "@/services/productService";
import { getCategories } from "@/services/categoryService";
import { useState, useEffect } from "react";

export default function ProductsPage() {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [totalPages, setTotalPages] = useState(0);

    const [params, setParams] = useState({
        page: 1,
        limit: 12,
        trash: 0,
        status: 1,
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);

                const data = await getProducts(params);
                setProducts(data.data || []);
                setTotalPages(data.totalPage || 1);

                const data1 = await getCategories({ trash: 0, status: 1 });
                setCategories(data1 || []);
            } catch (e) {
                setErrors({ message: e.message || "Lỗi tải dữ liệu" });
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [params]);

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">



            {/* Error */}
            {errors.message && (
                <div className="text-center">
                    <p className="inline-block px-4 py-2 text-sm text-red-600 bg-red-50 rounded-md">
                        {errors.message}
                    </p>
                </div>
            )}

            <div className="flex gap-10">
                <div className="w-1/5 space-y-8">
                    <Search setParams={setParams} params={params} />

                    <CategoryMenu categories={categories} params={params} setParams={setParams} />
                    <FilterProduct setParams={setParams} params={params} />
                </div>

                <div className="w-4/5 space-y-4">
                    {/* Product List */}
                    {loading ? (
                        "Loading..."
                    ) : (
                        <div className="bg-white rounded-xl shadow-sm p-4">
                            <ProductList products={products} title="Danh Sách Sản Phẩm" />
                        </div>
                    )}

                    {/* Pagination */}
                    {!loading && (
                        <div className="flex justify-center">
                            <Pagination
                                totalPages={totalPages}
                                params={params}
                                onChangeParams={setParams}
                            />
                        </div>
                    )}
                </div>
            </div>

        </div >
    );
}