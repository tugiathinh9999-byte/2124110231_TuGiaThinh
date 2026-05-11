"use client"
import Userinfo from "./auth/userinfo";
import Menu from "./Menu";
import { shopMenu } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function Header() {
    const { totalItems } = useCart();
    const router = useRouter();

    return (
        <header className="w-full bg-gray-50 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

                <div className="text-lg font-semibold text-gray-800 tracking-wide">
                    TuGiaThinh Shop
                </div>

                <nav className="hidden md:flex items-center gap-8 text-sm text-gray-600">
                    <Menu items={shopMenu} />
                </nav>

                <div className="flex items-center gap-5">

                    <div
                        onClick={() => router.push('/cart')}
                        className="flex items-center gap-1 text-gray-600 hover:text-gray-900 cursor-pointer"
                    >
                        <span>🛒({totalItems})</span>
                        <span className="text-sm">Cart</span>
                    </div>

                    <Userinfo />
                </div>

            </div>
        </header>
    );
}