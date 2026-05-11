"use client"
import Link from "next/link";
import CartItem from "@/components/shop/cart/CartItem";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
    const { cart, total, removeFromCart } = useCart();

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">

            {/* Title */}
            <h1 className="text-2xl font-bold text-gray-800 mb-6">
                🛒 Giỏ hàng
            </h1>

            {/* Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">

                <table className="w-full text-sm">

                    {/* Header */}
                    {/* Header */}
                    <thead className="bg-gray-100 text-gray-600 text-xs uppercase">
                        <tr>
                            <th className="px-4 py-3 text-left">Sản phẩm</th>
                            <th className="px-4 py-3 text-center">Giá</th>
                            <th className="px-4 py-3 text-center">Số lượng</th>
                            <th className="px-4 py-3 text-center">Thành tiền</th>
                            <th className="px-4 py-3 text-center">Xóa</th>
                        </tr>
                    </thead>

                    {/* Body */}
                    <tbody>
                        {cart.map(item => (
                            <tr key={item.product_id} className="border-t hover:bg-gray-50">

                                {/* Product */}
                                <td className="px-4 py-3 flex items-center gap-3">
                                    <img
                                        src={process.env.NEXT_PUBLIC_IMG_URL + item.image}
                                        className="w-16 h-16 object-cover rounded"
                                    />
                                    <span className="text-gray-800 line-clamp-2">
                                        {item.product_name}
                                    </span>
                                </td>

                                {/* Price */}
                                <td className="px-6 py-3 text-center text-red-500 font-semibold whitespace-nowrap">
                                    {item.price.toLocaleString("vi-VN")} đ
                                </td>

                                {/* Quantity */}
                                <td className="px-6 py-3 text-center">
                                    <div className="flex justify-center">
                                        <input
                                            value={item.quantity}
                                            readOnly
                                            className="w-12 text-center border border-gray-300 rounded-md bg-gray-50"
                                        />
                                    </div>
                                </td>

                                {/* Total */}
                                <td className="px-4 py-3 text-center text-red-500 font-semibold">
                                    {(item.price * item.quantity).toLocaleString("vi-VN")} đ
                                </td>
                                {/* Delete */}
                                <td className="px-4 py-3 text-center">
                                    <button
                                        onClick={() => removeFromCart(item.product_id)}
                                        className="text-red-500 hover:underline"
                                    >
                                        Xóa
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>


                </table>
            </div>

            {/* Total */}
            <div className="mt-6 bg-white border border-gray-200 rounded-xl p-4 shadow-sm">

                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-700">
                        Tổng tiền
                    </h2>

                    <span className="text-xl font-bold text-red-500">
                        {total.toLocaleString("vi-VN")} đ
                    </span>
                </div>

                {/* Nút Checkout */}
                <Link
                    href="/checkout"
                    className="mt-4 block w-full text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                >
                    Thanh toán
                </Link>

            </div>

        </div>
    );
}