import React from "react";

export default function Pagination({
    totalPages = 1,
    params = {},
    onChangeParams,
}) {
    const currentPage = params.page || 1;

    const startPage = Math.max(1, currentPage - 3);
    const endPage = Math.min(totalPages, currentPage + 3);

    const handleClick = (newPage) => {
        if (newPage < 1 || newPage > totalPages || newPage === currentPage) return;

        onChangeParams &&
            onChangeParams({
                ...params,
                page: newPage,
            });
    };

    return (
        <div className="flex items-center justify-center gap-2 mt-6 flex-wrap">

            {/* First */}
            <button
                onClick={() => handleClick(1)}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border rounded-md bg-white hover:bg-gray-100 disabled:opacity-50"
            >
                First
            </button>

            {/* Previous */}
            <button
                onClick={() => handleClick(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm border rounded-md bg-white hover:bg-gray-100 disabled:opacity-50"
            >
                Prev
            </button>

            {/* Pages */}
            {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
                const p = startPage + i;

                return (
                    <button
                        key={p}
                        onClick={() => handleClick(p)}
                        disabled={p === currentPage}
                        className={`px-3 py-1 text-sm rounded-md border transition
                            ${p === currentPage
                                ? "bg-blue-600 text-white border-blue-600"
                                : "bg-white hover:bg-gray-100"
                            }
                        `}
                    >
                        {p}
                    </button>
                );
            })}

            {/* Next */}
            <button
                onClick={() => handleClick(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border rounded-md bg-white hover:bg-gray-100 disabled:opacity-50"
            >
                Next
            </button>

            {/* Last */}
            <button
                onClick={() => handleClick(totalPages)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm border rounded-md bg-white hover:bg-gray-100 disabled:opacity-50"
            >
                Last
            </button>

        </div>
    );
}