import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
    const { addToCart } = useCart();
    return (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition overflow-hidden w-full">

            <Link href={'/products/' + product.product_id}>
                {/* Image */}
                <div className="relative h-44 w-full overflow-hidden">
                    <img
                        src={process.env.NEXT_PUBLIC_IMG_URL + product.image}
                        alt={product.product_name}
                        className="w-full h-full object-cover"
                    />

                    <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-0.5 rounded">
                        -40%
                    </span>

                    <div className="absolute bottom-2 left-2">
                        <span className="bg-yellow-400 text-white text-[10px] px-2 py-0.5 rounded">
                            VOUCHER
                        </span>
                    </div>
                </div>

                {/* Content */}
                <div className="p-3 flex flex-col gap-2">
                    <h3 className="text-sm text-gray-800 line-clamp-2 min-h-[40px]">
                        {product.product_name}
                    </h3>
                </div>
            </Link>

            {/* Price */}
            <div className="flex items-center gap-2 px-3">
                <span className="text-red-500 font-semibold">
                    {product.price} đ
                </span>
                <span className="text-gray-400 text-xs line-through">
                    {product.price * 1.2} đ
                </span>
            </div>

            {/* Rating */}
            <div className="text-yellow-400 text-xs px-3">
                ⭐⭐⭐⭐☆ <span className="text-gray-500">(120)</span>
            </div>

            {/* Button */}
            <div className="p-3">
                <button onClick={() => addToCart(product)} className="mt-2 w-full py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                    Thêm vào giỏ
                </button>
            </div>

        </div>
    );
}