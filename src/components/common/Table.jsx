export default function Table({ columns, data }) {
    return (
        <div className="overflow-x-auto">
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">

                {/* Header */}
                <thead>
                    <tr className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-sm uppercase">
                        {columns.map((col, index) => (
                            <th
                                key={col.key}
                                className={`px-4 py-3 text-left
                                    ${index === 0 ? "rounded-tl-lg" : ""}
                                    ${index === columns.length - 1 ? "rounded-tr-lg" : ""}
                                `}
                            >
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                {/* Body */}
                <tbody className="text-sm text-gray-700">
                    {data.map((row, index) => (
                        <tr
                            key={row.id ?? index}
                            className={`border-t hover:bg-gray-50
                ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}
            `}
                        >
                            {columns.map((col) => (
                                <td
                                    key={`${row.id ?? index}-${col.key}`}
                                    className={`px-4 py-3 align-middle
                        ${col.key === "actions" ? "text-right" : ""}
                    `}
                                >
                                    {row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    );
}