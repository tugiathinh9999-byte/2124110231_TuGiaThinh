"use client";

import Header from "@/components/shop/Header";
import Footer from "@/components/shop/Footer";
import { usePathname } from "next/navigation";
import { CartProvider } from "@/context/CartContext";

export default function ShopLayout({ children }) {
    const pathname = usePathname();

    // Những trang không cần Header & Footer
    const hideLayout =
        pathname.startsWith("/login") ||
        pathname.startsWith("/register");

    return (
        <div className="flex flex-col min-h-screen">
            <CartProvider>
                {!hideLayout && <Header />}


                <main className="flex-1">
                    {children}
                </main>

                {!hideLayout && <Footer />}
            </CartProvider>
        </div>
    );
}