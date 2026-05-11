"use client";
import React, { useState } from 'react';
import CartPage from '../cart/page';
import { useAuth } from '@/context/AuthProvider';
import { useCart } from "@/context/CartContext";
import { createOrder } from '@/services/orderService';

const Page = (props) => {
    const { user } = useAuth();
    const { cart, setCart } = useCart();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        user_id: user.user_id ? user.user_id : "",
        customer_name: user.fullname ? user.fullname : "",
        address: "",
        phone: "",
        email: user.email ? user.email : "",
        total: cart.total ? cart.total : 0,
        note: "",
        status: 1,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let data = {
            "order": formData,
            "detail": cart
        };

        try {
            setLoading(true);
            const res = await createOrder(data);
            setSuccess("Đặt hàng thành công");
            setCart([]);
        }
        catch (e) {
            console.log(e);
            setError("Đã xảy ra lỗi khi đặt hàng");
        }
        finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-6xl mx-auto px-4 pt-24 pb-12">
            <div className="flex flex-col lg:flex-row gap-6 items-start">

                {/* FORM */}
                <div className="w-full lg:w-1/2">
                    <form
                        className="bg-white p-6 rounded-xl shadow-md space-y-4"
                        onSubmit={handleSubmit}
                    >
                        <h2 className="text-xl font-semibold text-gray-800 text-center">
                            Thông tin đặt hàng
                        </h2>

                        {/* Message */}
                        {error && (
                            <p className="text-red-500 text-center text-sm">{error}</p>
                        )}
                        {success && (
                            <p className="text-green-500 text-center text-sm">{success}</p>
                        )}

                        {/* Name */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Họ tên
                            </label>
                            <input
                                type="text"
                                name="customer_name"
                                value={formData.customer_name}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Địa chỉ
                            </label>
                            <input
                                type="text"
                                name="address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Số điện thoại
                            </label>
                            <input
                                type="text"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Email
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Note */}
                        <div>
                            <label className="block text-sm text-gray-600 mb-1">
                                Ghi chú
                            </label>
                            <textarea
                                name="note"
                                rows="3"
                                value={formData.note}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            ></textarea>
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                        >
                            {loading ? "Đang xử lý..." : "Đặt hàng"}
                        </button>
                    </form>
                </div>

                {/* CART */}
                <div className="w-full lg:w-1/2">
                    <div className="bg-white p-6 rounded-xl shadow-md sticky top-24">
                        <CartPage />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Page;