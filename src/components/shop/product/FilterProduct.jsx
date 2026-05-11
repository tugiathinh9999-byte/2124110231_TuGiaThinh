"use client";
import { useState, useEffect } from "react";
import { getBrands } from "@/services/brandService";

export default function FilterProduct({ setParams }) {
    const [brands, setBrands] = useState([]);

    const [filter, setFilter] = useState({
        brand: "",
        tag: "",
        status: 1,
        view: "",
        price_min: "",
        price_max: ""
    });

    useEffect(() => {
        const fetchBrands = async () => {
            try {
                const data = await getBrands({
                    trash: 0,
                    status: 1
                });
                setBrands(data.data || data || []);
            } catch (error) {
                console.log("Lỗi load brand:", error);
            }
        };

        fetchBrands();
    }, []);

    const handleChange = (key, value) => {
        setFilter((prev) => ({
            ...prev,
            [key]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        let newParams = {
            page: 1,
            limit: 12,
            trash: 0
        };

        // Brand
        if (filter.brand !== "") {
            newParams.brand = filter.brand.trim();
        }

        // Tag
        if (filter.tag.trim() !== "") {
            newParams.tag = filter.tag.trim();
        }

        // Status
        if (filter.status !== "") {
            newParams.status = Number(filter.status);
        }

        // View
        if (filter.view !== "") {
            newParams.view = Number(filter.view);
        }

        // ✅ Price range
        if (filter.price_min !== "") {
            newParams.price_min = Number(filter.price_min);
        }

        if (filter.price_max !== "") {
            newParams.price_max = Number(filter.price_max);
        }

        console.log("PARAMS:", newParams);

        setParams(newParams);
    };

    const handleReset = () => {
        setFilter({
            brand: "",
            tag: "",
            status: 1,
            view: "",
            price_min: "",
            price_max: ""
        });

        setParams({
            page: 1,
            limit: 12,
            trash: 0,
            status: 1
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white p-4 rounded-xl shadow-md space-y-4 w-full"
        >
            <h2 className="text-lg font-semibold text-gray-700">
                Bộ lọc sản phẩm
            </h2>

            {/* Search */}
            <input
                type="search"
                placeholder="Tìm theo tên, tag..."
                value={filter.tag}
                onChange={(e) => handleChange("tag", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                outline-none focus:ring-2 focus:ring-blue-500"
            />

            {/* Brand */}
            <select
                value={filter.brand}
                onChange={(e) => handleChange("brand", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
                <option value="">Tất cả thương hiệu</option>
                {brands.map((item) => (
                    <option key={item.brand_id} value={item.brand_name}>
                        {item.brand_name}
                    </option>
                ))}
            </select>

            {/* Status */}
            <select
                value={filter.status}
                onChange={(e) => handleChange("status", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
                <option value="">Trạng thái</option>
                <option value="1">Đang bán</option>
                <option value="0">Ngưng bán</option>
            </select>

            {/* Price Range */}
            <div className="flex gap-2">
                <input
                    type="number"
                    placeholder="Giá từ"
                    value={filter.price_min}
                    onChange={(e) =>
                        handleChange("price_min", e.target.value)
                    }
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg"
                />

                <input
                    type="number"
                    placeholder="Đến"
                    value={filter.price_max}
                    onChange={(e) =>
                        handleChange("price_max", e.target.value)
                    }
                    className="w-1/2 px-3 py-2 border border-gray-300 rounded-lg"
                />
            </div>

            {/* View */}
            <input
                type="number"
                placeholder="Lượt xem từ..."
                value={filter.view}
                onChange={(e) => handleChange("view", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            />

            {/* Buttons */}
            <div className="flex gap-2">
                <button
                    type="submit"
                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg 
                    hover:bg-blue-700 transition"
                >
                    Lọc
                </button>

                <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 py-2 bg-gray-400 text-white rounded-lg 
                    hover:bg-gray-500 transition"
                >
                    Reset
                </button>
            </div>
        </form>
    );
}