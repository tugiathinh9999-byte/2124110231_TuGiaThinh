import { adminMenu } from "@/data/adminMenu";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r border-gray-200 p-4">

            <h3 className="text-lg font-semibold text-gray-800 mb-5">
                Admin
            </h3>

            <nav className="flex flex-col gap-2">
                {adminMenu.map(item => (
                    <a
                        key={item.href}
                        href={item.href}
                        className="px-3 py-2 rounded-lg text-sm text-gray-600 hover:bg-gray-100 hover:text-blue-600 transition"
                    >
                        {item.label}
                    </a>
                ))}
            </nav>

        </aside>
    );
}