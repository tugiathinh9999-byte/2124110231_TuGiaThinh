import ProductCard from "./ProductCard";

export default function ProductList({ products = [], title }) {
    return (
        <div className="w-full px-4 py-6">
            {/* Title */}
            <h1 className="text-2xl text-center font-bold text-gray-800 mb-6 pb-2">
                {title}
            </h1>

            {/* Empty state */}
            {products.length === 0 ? (
                <p className="text-center text-gray-500">
                    Không có sản phẩm
                </p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
                    {products.map((p) => (
                        <ProductCard
                            key={p.id || p.product_id}
                            product={p}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}