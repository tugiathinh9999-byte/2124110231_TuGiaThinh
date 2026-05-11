import { useCart } from "@/context/CartContext";

export default function ProductDetail({ product }) {
    const { addToCart } = useCart();
    if (!product) return <p className="text-center text-gray-500">Không tìm thấy sản phẩm</p>;

    return (
        <div className="flex flex-col md:flex-row gap-8">

            {/* Image */}
            <div className="w-full md:w-1/2 bg-gray-50 rounded-xl p-4 flex items-center justify-center">
                <img
                    src={process.env.NEXT_PUBLIC_IMG_URL + product.image}
                    alt={product.product_name}
                    className="max-h-[350px] object-contain hover:scale-105 transition"
                />
            </div>

            {/* Info */}
            <div className="w-full md:w-1/2 space-y-4">

                {/* Name */}
                <h2 className="text-2xl font-semibold text-gray-800">
                    {product.product_name}
                </h2>

                {/* Price */}
                <div className="flex items-center gap-3">
                    <span className="text-2xl font-bold text-red-500">
                        {product.price} đ
                    </span>

                    {/* Giá cũ fake */}
                    <span className="text-gray-400 line-through">
                        {product.price * 1.2} đ
                    </span>

                    {/* Discount */}
                    <span className="bg-red-100 text-red-500 text-xs px-2 py-1 rounded">
                        -20%
                    </span>
                </div>

                {/* Rating */}
                <div className="text-yellow-400 text-sm">
                    ⭐⭐⭐⭐☆ <span className="text-gray-500">(120 đánh giá)</span>
                </div>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                    {product.product_description}
                </p>

                {/* Button */}
                <button onClick={() => addToCart(product)} className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Thêm vào giỏ
                </button>

            </div>
        </div>
    );
}