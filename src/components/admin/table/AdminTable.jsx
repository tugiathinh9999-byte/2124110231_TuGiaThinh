import Table from "@/components/common/Table";

export default function AdminTable({ columns, data = [], onEdit, onDelete }) {
    const extendedColumns = [
        { key: "stt", label: "STT" },
        ...columns,
        { key: "actions", label: "Actions" },
    ];

    const tableData = (Array.isArray(data) ? data : []).map((item, index) => ({
        stt: index + 1,
        ...item,

        actions: (
            <div className="flex justify-end items-center gap-2">

                {/* Edit */}
                <button className="px-3 py-1 text-xs font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600 transition"
                    onClick={() => { onEdit && onEdit(item) }}>
                    Sửa
                </button>

                {/* Delete */}
                <button className="px-3 py-1 text-xs font-medium text-white bg-red-500 rounded-md hover:bg-red-600 transition"
                    onClick={() => { onDelete && onDelete(item) }}>
                    Xóa
                </button>

            </div>
        ),
    }));

    return (
        <div className="overflow-x-auto">
            <Table columns={extendedColumns} data={tableData} />
        </div>
    );
}