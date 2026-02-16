"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tag, Check, X } from "lucide-react";
import { toast } from "sonner";

interface CouponSectionProps {
    onApplyCoupon: (code: string, discountAmount: number) => void;
    onRemoveCoupon: () => void;
    appliedCoupon: string | null;
}

const AVAILABLE_OFFERS = [
    { code: "WELCOME10", discount: 10, type: "percent", desc: "Get 10% OFF on your first order" },
    { code: "SAVE50", discount: 50, type: "flat", desc: "Flat ₹50 OFF on orders above ₹999" },
];

export function CouponSection({ onApplyCoupon, onRemoveCoupon, appliedCoupon }: CouponSectionProps) {
    const [code, setCode] = useState("");
    const [error, setError] = useState("");

    const handleApply = () => {
        setError("");
        const offer = AVAILABLE_OFFERS.find(o => o.code === code.toUpperCase());

        if (offer) {
            onApplyCoupon(offer.code, offer.discount); // Simply passing value, calculation logic ideally in parent or context
            toast.success(`Coupon ${offer.code} applied!`);
        } else {
            setError("Invalid coupon code");
            toast.error("Invalid coupon code");
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Tag className="w-5 h-5 text-rose-500" />
                Offers & Coupons
            </h3>

            {!appliedCoupon ? (
                <div className="space-y-4">
                    <div className="flex gap-2">
                        <Input
                            placeholder="Enter Coupon Code"
                            value={code}
                            onChange={(e) => setCode(e.target.value.toUpperCase())}
                            className="uppercase placeholder:normal-case font-medium"
                        />
                        <Button
                            onClick={handleApply}
                            disabled={!code}
                            className="bg-gray-900 text-white hover:bg-gray-800"
                        >
                            Apply
                        </Button>
                    </div>
                    {error && <p className="text-xs text-red-500 font-medium">{error}</p>}

                    {/* Available Offers List */}
                    <div className="mt-4 pt-4 border-t border-dashed border-gray-200">
                        <p className="text-xs text-gray-500 font-medium mb-3 uppercase tracking-wider">Available Offers</p>
                        <div className="space-y-2">
                            {AVAILABLE_OFFERS.map((offer) => (
                                <button
                                    key={offer.code}
                                    onClick={() => { setCode(offer.code); }}
                                    className="w-full text-left p-3 border border-rose-100 bg-rose-50/30 rounded-lg hover:bg-rose-50 transition-colors flex justify-between items-center group"
                                >
                                    <div>
                                        <p className="font-bold text-gray-800 text-sm">{offer.code}</p>
                                        <p className="text-xs text-gray-500">{offer.desc}</p>
                                    </div>
                                    <span className="text-xs font-semibold text-rose-600 opacity-0 group-hover:opacity-100 transition-opacity">
                                        APPLY
                                    </span>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="bg-green-50 border border-green-200 rounded-lg p-3 flex justify-between items-center">
                    <div className="flex items-center gap-2 text-green-700">
                        <div className="bg-green-100 p-1 rounded-full">
                            <Check className="w-3 h-3" />
                        </div>
                        <div>
                            <p className="text-sm font-bold">'{appliedCoupon}' applied</p>
                            <p className="text-xs text-green-600">Savings applied to total</p>
                        </div>
                    </div>
                    <button
                        onClick={() => { setCode(""); onRemoveCoupon(); }}
                        className="text-gray-400 hover:text-red-500 transition-colors p-1"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
}
