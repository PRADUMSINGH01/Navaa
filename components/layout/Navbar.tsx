"use client";

import Link from "next/link";
import { Search, ShoppingBag, User, LogOut } from "lucide-react";
import { useState } from "react";
// import { useAuth } from "@/lib/auth-context"; // switching to NextAuth or keeping if it wraps
import { useSession, signOut } from "next-auth/react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/store/cart-store";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { Button } from "@/components/ui/button";

export function Navbar() {
    // const { user, logout } = useAuth();
    const { data: session } = useSession();
    const user = session?.user;

    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const { toggleCart, getCartCount } = useCartStore();
    const cartCount = getCartCount();

    return (
        <>
            <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md hidden md:block">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="text-2xl font-serif font-bold tracking-tight text-emerald-950">
                        NAVAA
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
                        <Link href="/" className="hover:text-pink-600 transition-colors">
                            Home
                        </Link>
                        <Link href="/shop" className="hover:text-pink-600 transition-colors">
                            Shop
                        </Link>
                        <Link href="/about" className="hover:text-pink-600 transition-colors">
                            Our Story
                        </Link>
                    </nav>

                    {/* Icons */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-pink-50 rounded-full transition-colors text-gray-600 hover:text-pink-600">
                            <Search className="w-5 h-5" />
                        </button>

                        {/* User Profile / Login */}
                        <div className="relative">
                            {user ? (
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="p-2 hover:bg-pink-50 rounded-full transition-colors text-gray-600 hover:text-pink-600"
                                >
                                    <User className="w-5 h-5" />
                                </button>
                            ) : (
                                <Link href="/auth/login">
                                    <Button variant="ghost" size="sm" className="hidden lg:flex">
                                        Login
                                    </Button>
                                    <button className="p-2 lg:hidden hover:bg-pink-50 rounded-full transition-colors text-gray-600">
                                        <User className="w-5 h-5" />
                                    </button>
                                </Link>
                            )}

                            {/* Profile Dropdown */}
                            <AnimatePresence>
                                {isProfileOpen && user && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setIsProfileOpen(false)}
                                        />
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-100 z-50 overflow-hidden"
                                        >
                                            <div className="px-4 py-3 border-b border-gray-100">
                                                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                                                <p className="text-xs text-gray-500 truncate">{user.email}</p>
                                            </div>
                                            <Link href="/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-700">
                                                Profile Settings
                                            </Link>
                                            <Link href="/account?tab=orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-pink-700">
                                                My Orders
                                            </Link>
                                            <button
                                                onClick={() => {
                                                    signOut();
                                                    setIsProfileOpen(false);
                                                }}
                                                className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                Sign Out
                                            </button>
                                        </motion.div>
                                    </>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Cart */}
                        <button
                            onClick={toggleCart}
                            className="p-2 hover:bg-pink-50 rounded-full transition-colors text-gray-600 hover:text-pink-600 relative"
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute top-0 right-0 w-4 h-4 bg-pink-600 text-white text-[10px] flex items-center justify-center rounded-full font-bold">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>
            </header>

            <CartDrawer />
        </>
    );
}

