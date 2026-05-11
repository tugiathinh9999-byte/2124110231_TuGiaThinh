"use client"
import { getBrands } from '@/services/brandService';
import React, { useEffect, useState } from 'react'
import Select from './Select';

export default function BrandSelect({ name, value, onChange }) {
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errors, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getBrands({ trash: 0 });
                console.log("API raw:", data);

                // Nếu API trả về { data: [...] }
                if (Array.isArray(data.data)) {
                    setBrands(data.data);
                } else if (Array.isArray(data)) {
                    // Nếu API trả về trực tiếp [...]
                    setBrands(data);
                } else {
                    setBrands([]);
                }
            } catch (e) {
                setError(e.response?.data || { message: "Lỗi xảy ra" });
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        console.log("brands updated:", brands);
    }, [brands]);

    return (
        <div>
            {loading ? (
                "loading brands"
            ) : errors ? (
                <p>{errors.message}</p>
            ) : (
                <Select
                    options={brands}
                    valueKey="brand_id"
                    labelKey="brand_name"
                    name={name}
                    value={value}
                    onChange={onChange}
                />
            )}
        </div>
    );
}
