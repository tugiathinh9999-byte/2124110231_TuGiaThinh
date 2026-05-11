import Link from "next/link";
export default function Menu({ items }) {
    return (
        <nav className="flex items-center gap-6">
            {items.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm font-medium text-gray-600 hover:text-blue-600 transition relative"
                >
                    {item.label}

                    {/* underline hover */}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all group-hover:w-full"></span>
                </Link>
            ))}
        </nav>
    );
}