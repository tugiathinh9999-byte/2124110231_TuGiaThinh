export default function CartItem({ item }) {
    return (
        <div className="flex items-center justify-between gap-4">

            <span className="flex-1 text-gray-800">
                {item.product_name}
            </span>

            <input
                type="number"
                value={item.quantity}
                min="1"
                readOnly
                className="w-16 text-center border border-gray-300 rounded-md"
            />

            <span className="text-red-500 font-semibold">
                {item.price}
            </span>

        </div>
    );
}