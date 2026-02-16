"use client";

import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle, CreditCard, ShieldCheck, Lock } from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { AddressManager, Address } from "@/components/checkout/AddressManager";
import { CouponSection } from "@/components/checkout/CouponSection";

export default function CheckoutPage() {
    const { items, getCartTotal, clearCart } = useCartStore();
    const [isClient, setIsClient] = useState(false);
    const [isOrderPlaced, setIsOrderPlaced] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Checkout State
    const [selectedAddress, setSelectedAddress] = useState<Address | null>(null);
    const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
    const [discountAmount, setDiscountAmount] = useState(0);

    useEffect(() => {
        setIsClient(true);
    }, []);

    const handlePlaceOrder = () => {
        if (!selectedAddress) {
            toast.error("Please select a delivery address");
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            setIsOrderPlaced(true);
            clearCart();
            toast.success("Order Placed Successfully!");
            window.scrollTo(0, 0);
        }, 2000);
    };

    const handleApplyCoupon = (code: string, discount: number) => {
        setAppliedCoupon(code);
        // Simple mock logic: if < 100 it's percent, else flat
        const total = getCartTotal();
        let finalDiscount = 0;

        if (discount < 100) {
            // Percentage
            finalDiscount = Math.round((total * discount) / 100);
        } else {
            // Flat
            finalDiscount = discount;
        }

        setDiscountAmount(finalDiscount);
    };

    const handleRemoveCoupon = () => {
        setAppliedCoupon(null);
        setDiscountAmount(0);
        toast.info("Coupon removed");
    };

    if (!isClient) return null;

    if (isOrderPlaced) {
        return (
            <div className="min-h-screen bg-[#fefcfa] flex items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center"
                >
                    <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-12 h-12 text-green-500" />
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Order Confirmed!</h1>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Thank you for shopping with Vanya. Your order <span className="font-semibold text-gray-900">#ORD-{Math.floor(Math.random() * 10000)}</span> has been placed successfully.
                    </p>
                    <div className="bg-gray-50 p-4 rounded-lg mb-8 text-left text-sm text-gray-600">
                        <p className="mb-1"><span className="font-medium text-gray-900">Delivering to:</span> {selectedAddress?.name}</p>
                        <p>{selectedAddress?.street}, {selectedAddress?.city} - {selectedAddress?.pincode}</p>
                    </div>
                    <Link href="/shop">
                        <Button className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-lg">
                            Continue Shopping
                        </Button>
                    </Link>
                </motion.div>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-[#fefcfa] flex flex-col items-center justify-center gap-4 p-4 text-center">
                <h1 className="text-2xl font-serif text-gray-900">Your bag is empty</h1>
                <p className="text-gray-500 mb-4">Looks like you haven't added anything yet.</p>
                <Link href="/shop">
                    <Button className="bg-rose-500 hover:bg-rose-600 text-white px-8">
                        Start Shopping
                    </Button>
                </Link>
            </div>
        );
    }

    const subtotal = getCartTotal();
    const shipping = subtotal > 999 ? 0 : 99;
    const grandTotal = subtotal + shipping - discountAmount;

    return (
        <div className="min-h-screen bg-[#fefcfa] pb-12">
            {/* Professional Header */}
            <div className="bg-white border-b border-gray-100 sticky top-0 z-20 shadow-sm">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link href="/shop" className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 font-medium">
                        <ArrowLeft className="w-4 h-4" />
                        Back
                    </Link>
                    <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-green-600" />
                        <span className="font-serif font-bold text-lg tracking-tight text-gray-900">SECURE CHECKOUT</span>
                    </div>
                    <div className="w-16" />
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

                    {/* Left Column: Address, Payment */}
                    <div className="lg:col-span-7 space-y-6">
                        {/* Address Section */}
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                            <AddressManager
                                selectedAddressId={selectedAddress?.id || null}
                                onSelectAddress={setSelectedAddress}
                            />
                        </section>

                        {/* Payment Section */}
                        <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-3 border-b border-gray-100 pb-4">
                                <CreditCard className="w-6 h-6 text-rose-500" />
                                Payment Options
                            </h2>
                            <div className="space-y-3">
                                <label className="flex items-center gap-4 p-4 border border-rose-200 bg-rose-50/40 rounded-xl cursor-pointer ring-1 ring-rose-200">
                                    <div className="w-5 h-5 rounded-full border-[6px] border-rose-500 bg-white" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-900">Cash on Delivery (COD)</p>
                                        <p className="text-xs text-gray-500">Pay at your doorstep</p>
                                    </div>
                                </label>
                                <label className="flex items-center gap-4 p-4 border border-gray-100 rounded-xl opacity-60 cursor-not-allowed bg-gray-50">
                                    <div className="w-5 h-5 rounded-full border border-gray-300" />
                                    <div className="flex-1">
                                        <p className="font-bold text-gray-700">Online Payment</p>
                                        <p className="text-xs text-gray-500">Credit/Debit Card, UPI, NetBanking (Unavailable)</p>
                                    </div>
                                </label>
                            </div>
                        </section>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="lg:col-span-5 space-y-6">
                        {/* Order Items */}
                        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-900 mb-4">Order Summary ({items.length})</h2>

                            <div className="space-y-4 max-h-64 overflow-y-auto pr-2 mb-6 custom-scrollbar">
                                {items.map((item) => (
                                    <div key={item.variantId} className="flex gap-4 group">
                                        <div className="relative w-16 h-20 bg-gray-50 rounded-lg overflow-hidden shrink-0 border border-gray-100">
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover"
                                            />
                                            <span className="absolute bottom-0 right-0 bg-gray-900 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-tl-md font-bold">
                                                {item.quantity}
                                            </span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug mb-1">{item.name}</h3>
                                            <p className="text-xs text-gray-500 mb-1 font-medium">{item.size} <span className="mx-1">•</span> {item.color}</p>
                                            <p className="text-sm font-bold text-gray-900">₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Coupon Section */}
                            <CouponSection
                                onApplyCoupon={handleApplyCoupon}
                                onRemoveCoupon={handleRemoveCoupon}
                                appliedCoupon={appliedCoupon}
                            />

                            {/* Price Breakdown */}
                            <div className="border-t border-gray-100 pt-6 mt-6 space-y-3 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                                        {shipping === 0 ? "FREE" : `₹${shipping}`}
                                    </span>
                                </div>
                                {discountAmount > 0 && (
                                    <div className="flex justify-between text-green-600 font-medium">
                                        <span>Discount ({appliedCoupon})</span>
                                        <span>- ₹{discountAmount.toLocaleString("en-IN")}</span>
                                    </div>
                                )}

                                <div className="flex justify-between items-end font-bold text-gray-900 pt-4 border-t border-dashed border-gray-200 mt-4">
                                    <span>Grand Total</span>
                                    <span className="text-2xl">₹{grandTotal.toLocaleString("en-IN")}</span>
                                </div>
                                <p className="text-[10px] text-gray-400 text-right mt-1">Inclusive of all taxes</p>
                            </div>

                            {/* Stick to bottom on mobile */}
                            <div className="mt-8">
                                <Button
                                    onClick={handlePlaceOrder}
                                    disabled={isLoading}
                                    className="w-full h-14 bg-gray-900 hover:bg-gray-800 text-white rounded-xl gap-2 text-base font-bold shadow-xl shadow-gray-200 hover:shadow-2xl transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isLoading ? (
                                        "Processing Order..."
                                    ) : (
                                        <span className="flex items-center gap-2">
                                            Place Order <ArrowLeft className="w-4 h-4 rotate-180" />
                                        </span>
                                    )}
                                </Button>
                            </div>

                            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400 bg-gray-50 py-2 rounded-lg">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>100% Secure & Encrypted Payment</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
