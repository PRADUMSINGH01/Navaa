"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag, Eye } from "lucide-react";

export interface ProductCardProps {
    id: string;
    name: string;
    slug: string;
    price: string | number;
    originalPrice?: string | number;
    image: string;
    category: string;
    tags?: string[];
    colors?: string[];
}

export function ProductCard({
    id,
    name,
    slug,
    price,
    originalPrice,
    image,
    category,
    tags,
    colors,
}: ProductCardProps) {
    const primaryTag = tags?.[0];

    const numPrice = Number(String(price).replace(/[^0-9.]/g, "")) || 0;
    const numOriginal = originalPrice
        ? Number(String(originalPrice).replace(/[^0-9.]/g, "")) || 0
        : 0;
    const discount =
        numOriginal > numPrice
            ? Math.round(((numOriginal - numPrice) / numOriginal) * 100)
            : 0;

    return (
        <div className="group relative bg-white rounded-2xl overflow-hidden border border-rose-100/60 hover:border-rose-200 hover:shadow-[0_8px_30px_rgba(236,72,153,0.08)] transition-all duration-500">
            <Link href={`/shop/${slug}`}>
                <div className="aspect-[3/4] relative overflow-hidden bg-gradient-to-b from-rose-50/50 to-gray-50">
                    {image ? (
                        <Image
                            src={image}
                            alt={name}
                            fill
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full gap-2">
                            <div className="w-16 h-16 rounded-full bg-rose-50 flex items-center justify-center">
                                <ShoppingBag className="w-7 h-7 text-rose-300" />
                            </div>
                            <span className="text-xs text-rose-300 font-medium">No Image</span>
                        </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
                        {primaryTag && (
                            <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-white bg-gray-900/90 backdrop-blur-sm rounded-md shadow-sm">
                                {primaryTag}
                            </span>
                        )}
                        {discount > 0 && (
                            <span className="px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white bg-rose-500 rounded-md shadow-sm">
                                {discount}% OFF
                            </span>
                        )}
                    </div>

                    {/* Wishlist Button */}
                    <button className="absolute top-3 right-3 p-2.5 bg-white/90 backdrop-blur-sm rounded-full text-rose-300 hover:text-rose-500 hover:bg-white shadow-sm opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 hover:scale-110">
                        <Heart className="w-4 h-4" />
                    </button>

                    {/* Hover Overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-400 ease-out bg-gradient-to-t from-black/50 via-black/20 to-transparent md:flex hidden justify-center items-end pt-16">
                        <button className="w-full py-2.5 bg-white/95 backdrop-blur-sm text-gray-900 hover:bg-rose-50 text-xs font-semibold rounded-lg shadow-lg flex items-center justify-center gap-2 transition-colors">
                            <Eye className="w-3.5 h-3.5" />
                            Quick View
                        </button>
                    </div>
                </div>
            </Link>

            <div className="p-4">
                {/* Category */}
                <p className="text-[10px] text-rose-500 font-semibold mb-1.5 uppercase tracking-[0.15em]">
                    {category?.replace("-", " ")}
                </p>

                {/* Name */}
                <Link href={`/shop/${slug}`}>
                    <h3 className="font-serif font-medium text-gray-800 group-hover:text-rose-600 transition-colors line-clamp-1 text-sm md:text-[15px] leading-snug">
                        {name}
                    </h3>
                </Link>

                {/* Color Dots */}
                {colors && colors.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-2">
                        {colors.slice(0, 4).map((color) => (
                            <span
                                key={color}
                                className="w-3 h-3 rounded-full border border-gray-200 shadow-inner"
                                style={{ backgroundColor: color.toLowerCase() }}
                                title={color}
                            />
                        ))}
                        {colors.length > 4 && (
                            <span className="text-[10px] text-gray-400 ml-0.5">
                                +{colors.length - 4}
                            </span>
                        )}
                    </div>
                )}

                {/* Price Row */}
                <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-baseline gap-2">
                        <span className="font-bold text-gray-900 text-sm md:text-base">
                            ₹{numPrice.toLocaleString("en-IN")}
                        </span>
                        {numOriginal > numPrice && (
                            <span className="text-[11px] text-gray-400 line-through">
                                ₹{numOriginal.toLocaleString("en-IN")}
                            </span>
                        )}
                    </div>
                    <Link
                        href={`/shop/${slug}`}
                        className="md:hidden p-2.5 bg-rose-50 rounded-full text-rose-500 hover:bg-rose-100 hover:text-rose-600 active:scale-90 transition-all"
                    >
                        <ShoppingBag className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
