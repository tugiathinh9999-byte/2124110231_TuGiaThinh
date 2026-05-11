export default function Button({ children, params, setParams, category_name }) {
    return (
        <button className="
            w-full py-2 
            text-sm font-medium text-gray-700
            bg-gray-50 
            border border-gray-200 
            rounded-lg 
            hover:bg-blue-500 hover:text-white hover:border-blue-500
            transition
        "
            onClick={() => {
                setParams((prev) => ({
                    ...prev,
                    ...(category_name && { category: category_name })
                }
                ))
            }}>
            {children}
        </button>
    );
}