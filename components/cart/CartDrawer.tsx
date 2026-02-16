"use client";

import { ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function CartDrawer() {
    const { items, isOpen, toggleCart, updateQuantity, removeItem, getCartTotal } = useCartStore();
    const total = getCartTotal();

    return (
        <Sheet open={isOpen} onOpenChange={toggleCart}>
            <SheetContent className="w-full sm:max-w-md flex flex-col">
                <SheetHeader>
                    <SheetTitle className="font-serif text-2xl">Your Bag ({items.length})</SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-y-auto py-6 space-y-6">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                            <ShoppingBag className="w-16 h-16 text-gray-300" />
                            <p className="text-gray-500 text-lg">Your bag is empty.</p>
                            <Button onClick={toggleCart} variant="outline">
                                Continue Shopping
                            </Button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.variantId} className="flex gap-4">
                                <div className="relative w-20 h-24 bg-gray-100 rounded-md overflow-hidden shrink-0">
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-medium text-gray-900 line-clamp-1">{item.name}</h3>
                                        <p className="text-sm text-gray-500">{item.size} / {item.color}</p>
                                        <p className="text-sm font-medium mt-1">₹{item.price}</p>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center border rounded-md">
                                            <button
                                                onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                                                className="p-1 hover:bg-gray-100 disabled:opacity-50"
                                                disabled={item.quantity <= 1}
                                            >
                                                <Minus className="w-3 h-3" />
                                            </button>
                                            <span className="text-xs w-6 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                                                className="p-1 hover:bg-gray-100"
                                            >
                                                <Plus className="w-3 h-3" />
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeItem(item.variantId)}
                                            className="text-gray-400 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="border-t pt-6 space-y-4">
                        <div className="flex items-center justify-between text-lg font-medium">
                            <span>Subtotal</span>
                            <span>₹{total.toFixed(2)}</span>
                        </div>
                        <p className="text-xs text-gray-500 text-center">
                            Shipping and taxes calculated at checkout.
                        </p>
                        <div className="grid gap-3">
                            <Link href="/checkout" onClick={toggleCart}>
                                <Button className="w-full bg-emerald-900 hover:bg-emerald-800 text-white" size="lg">
                                    Checkout
                                </Button>
                            </Link>
                            <Button variant="outline" onClick={toggleCart}>
                                Continue Shopping
                            </Button>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
    );
}
