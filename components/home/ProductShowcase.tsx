"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { ShoppingBag, Heart, ChevronLeft, ChevronRight } from "lucide-react";

interface Product {
    id: string;
    name: string;
    slug: string;
    price: number | string;
    originalPrice?: number | string;
    images?: string[];
    image?: string; // Fallback
    tags?: string[];
    tag?: string; // Fallback
}

interface ProductShowcaseProps {
    title: string;
    subtitle?: string;
    products: Product[];
    viewAllLink?: string;
    badgeText?: string;
}

const tagColors: Record<string, string> = {
    New: "bg-rose-600 text-white",
    Bestseller: "bg-gray-900 text-white",
    Sale: "bg-orange-500 text-white",
};

export function ProductShowcase({
    title,
    subtitle = "Explore our latest collection",
    products,
    viewAllLink = "/shop",
    badgeText
}: ProductShowcaseProps) {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const checkScroll = () => {
        const el = scrollRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 10);
        setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
    };

    const scroll = (dir: "left" | "right") => {
        const el = scrollRef.current;
        if (!el) return;
        const cardWidth = el.querySelector("a")?.clientWidth || 280;
        el.scrollBy({ left: dir === "left" ? -cardWidth - 16 : cardWidth + 16, behavior: "smooth" });
    };

    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        checkScroll();
        el.addEventListener("scroll", checkScroll, { passive: true });
        return () => el.removeEventListener("scroll", checkScroll);
    }, []);

    if (!products || products.length === 0) return null;

    return (
        <section className="py-16 md:py-24 bg-background relative overflow-hidden">
            {/* Background Decor - vary slightly or keep subtle */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-rose-50 rounded-full blur-3xl opacity-40 -translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
                    <div className="text-center md:text-left w-full md:w-auto">
                        {badgeText && (
                            <span className="inline-block py-1 px-3 mb-3 rounded-full bg-rose-50 border border-rose-100 text-[10px] font-bold tracking-[0.2em] uppercase text-rose-800">
                                {badgeText}
                            </span>
                        )}
                        <h2 className="text-3xl md:text-5xl font-serif font-medium text-on-surface leading-tight tracking-[-0.02em]">
                            {title}
                        </h2>
                        <div className="h-1 w-20 bg-gradient-to-r from-primary to-primary-container rounded-full mt-4 mx-auto md:mx-0" />
                        <p className="text-on-surface/80 mt-3 font-serif italic">{subtitle}</p>
                    </div>

                    {/* Desktop scroll arrows */}
                    <div className="hidden md:flex items-center gap-3">
                        <button
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                            className="w-12 h-12 rounded-full border hairline-ghost-border bg-surface-container-lowest flex items-center justify-center text-on-surface hover:text-primary hover:bg-surface-container-low transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                            className="w-12 h-12 rounded-full border hairline-ghost-border bg-surface-container-lowest flex items-center justify-center text-on-surface hover:text-primary hover:bg-surface-container-low transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Horizontal scroll */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scrollbar-hide pb-10 -mx-4 px-4 md:px-0 snap-x snap-mandatory"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {products.map((product) => {
                        const displayImage = product.images?.[0] || product.image || "/placeholder.jpg";
                        const displayTag = product.tags?.[0] || product.tag;
                        const displayPrice = typeof product.price === 'number' ? product.price.toLocaleString("en-IN") : product.price;
                        const displayOriginalPrice = typeof product.originalPrice === 'number' ? product.originalPrice.toLocaleString("en-IN") : product.originalPrice;

                        return (
                            <Link
                                key={product.id}
                                href={`/shop/${product.slug}`}
                                className="group flex-shrink-0 w-[260px] md:w-[300px] snap-start"
                            >
                                <div className="relative p-3 bg-surface-container-low rounded-[24px] transition-all duration-500 hover:bg-surface-container-lowest hover:ambient-shadow group">

                                    {/* Image Container with Arched Top */}
                                    <div className="relative aspect-[3/4] overflow-hidden bg-rose-50"
                                        style={{ borderRadius: "20px 20px 12px 12px" }}
                                    >
                                        <Image
                                            src={displayImage}
                                            alt={product.name}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                            sizes="(max-width: 768px) 260px, 300px"
                                        />

                                        {/* Tag */}
                                        {displayTag && (
                                            <span className={`absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm z-10 ${tagColors[displayTag] || "bg-white text-gray-900"}`}>
                                                {displayTag}
                                            </span>
                                        )}

                                        {/* Hover Actions Overlay */}
                                        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 bg-gradient-to-t from-surface-container-lowest/95 via-surface-container-lowest/80 to-transparent pt-12">
                                            <button
                                                className="w-full py-3 bg-on-surface text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-colors flex items-center justify-center gap-2 ambient-shadow"
                                                onClick={(e) => {
                                                    e.preventDefault();
                                                    // TODO: Quick add
                                                }}
                                            >
                                                <ShoppingBag className="w-3.5 h-3.5" />
                                                Add to Bag
                                            </button>
                                        </div>
                                    </div>

                                    {/* Product Details */}
                                    <div className="pt-4 pb-2 px-1 text-center">
                                        <h3 className="font-serif text-lg text-on-surface truncate group-hover:text-primary transition-colors">
                                            {product.name}
                                        </h3>
                                        <div className="flex items-center justify-center gap-3 mt-1.5">
                                            <span className="text-sm font-bold text-on-surface tracking-[0.01em]">₹{displayPrice}</span>
                                            {displayOriginalPrice && (
                                                <span className="text-xs text-gray-400 line-through decoration-rose-300">₹{displayOriginalPrice}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}

                    {/* View All Card */}
                    <Link
                        href={viewAllLink}
                        className="flex-shrink-0 w-[200px] md:w-[240px] snap-start flex items-center justify-center"
                    >
                        <div className="w-full aspect-[3/4] rounded-[24px] border hairline-ghost-border flex flex-col items-center justify-center text-center p-6 hover:bg-surface-container-lowest transition-all group cursor-pointer bg-surface-container-low">
                            <div className="w-14 h-14 rounded-full bg-white shadow-md flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                                <ChevronRight className="w-6 h-6 text-primary" />
                            </div>
                            <h3 className="font-serif text-lg font-medium text-on-surface group-hover:text-primary transition-colors">
                                View All
                            </h3>
                            <p className="text-xs text-primary-container mt-1 font-medium uppercase tracking-wider">
                                Discover More
                            </p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
