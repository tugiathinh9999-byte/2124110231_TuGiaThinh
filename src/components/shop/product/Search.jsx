import { useState } from "react";

export default function Search({ setParams, params }) {
    const [searchKey, setSearchKey] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setParams((prev) => ({
            ...prev,

            name: searchKey
        }));
    };

    const handleReset = () => {
        setSearchKey("");

        setParams(() => ({
            page: 1,
            limit: 12,
            trash: 0,
            status: 1,
        }));
    };

    return (
        <form
            className="w-full space-y-2"
            onSubmit={handleSubmit}
        >
            {/* Input */}
            <input
                type="search"
                value={searchKey}
                placeholder="Tìm kiếm..."
                className="w-full px-3 py-2 border border-gray-300 rounded-lg 
                   outline-none focus:ring-2 focus:ring-blue-500"
                onChange={(e) => setSearchKey(e.target.value)}
            />

            {/* Buttons */}
            <div className="flex gap-2">
                <button
                    type="submit"
                    className="flex-1 py-2 bg-blue-500 text-white rounded-lg 
                       hover:bg-blue-600 transition"
                >
                    Tìm
                </button>

                <button
                    type="button"
                    onClick={handleReset}
                    className="flex-1 py-2 bg-gray-500 text-white rounded-lg 
                       hover:bg-gray-600 transition"
                >
                    Reset
                </button>
            </div>
        </form>
    );
}