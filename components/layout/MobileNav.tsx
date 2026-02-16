import Link from "next/link";
import { Home, LayoutGrid, ShoppingBag, User } from "lucide-react";

export function MobileNav() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-100 md:hidden pb-safe">
            <div className="flex items-center justify-around h-16">
                <Link
                    href="/"
                    className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-pink-600 active:text-pink-700 transition-colors gap-1"
                >
                    <Home className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Home</span>
                </Link>
                <Link
                    href="/shop"
                    className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-pink-600 active:text-pink-700 transition-colors gap-1"
                >
                    <LayoutGrid className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Shop</span>
                </Link>
                <Link
                    href="/cart"
                    className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-pink-600 active:text-pink-700 transition-colors gap-1"
                >
                    <div className="relative">
                        <ShoppingBag className="w-6 h-6" />
                        <span className="absolute -top-1 -right-1 w-3 h-3 bg-pink-600 rounded-full border-2 border-white"></span>
                    </div>
                    <span className="text-[10px] font-medium">Cart</span>
                </Link>
                <Link
                    href="/account"
                    className="flex flex-col items-center justify-center w-full h-full text-gray-600 hover:text-pink-600 active:text-pink-700 transition-colors gap-1"
                >
                    <User className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Account</span>
                </Link>
            </div>
        </div>
    );
}
