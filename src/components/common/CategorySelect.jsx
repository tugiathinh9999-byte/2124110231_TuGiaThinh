"use client"
import { getCategories } from '@/services/categoryService';
import React, { useEffect, useState } from 'react'
import Select from './Select';

export default function CategorySelect({ name, value, onChange }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [errors, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const data = await getCategories({ trash: 0 });
                console.log("API raw:", data);

                // Nếu API trả về { data: [...] }
                if (Array.isArray(data.data)) {
                    setCategories(data.data);
                } else if (Array.isArray(data)) {
                    // Nếu API trả về trực tiếp [...]
                    setCategories(data);
                } else {
                    setCategories([]);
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
        console.log("categories updated:", categories);
    }, [categories]);

    return (
        <div>
            {loading ? (
                "loading categories"
            ) : errors ? (
                <p>{errors.message}</p>
            ) : (
                <Select
                    options={categories}
                    valueKey="cat_id"
                    labelKey="cat_name"
                    name={name}
                    value={value}
                    onChange={onChange}
                />
            )}
        </div>
    );
}
