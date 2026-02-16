"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import { ShoppingBag, Heart, ChevronLeft, ChevronRight } from "lucide-react";

interface Product {
    id: string;
    name: string;
    slug: string;
    price: string;
    originalPrice?: string;
    image: string;
    tag?: string;
}

const placeholderProducts: Product[] = [
    {
        id: "1",
        name: "Floral Anarkali Kurti",
        slug: "floral-anarkali-kurti",
        price: "1,499",
        originalPrice: "2,999",
        image: "https://images.unsplash.com/photo-1614886137484-30d3f1f86ff0?q=80&w=600&auto=format&fit=crop",
        tag: "New",
    },
    {
        id: "2",
        name: "Chikankari Straight Kurti",
        slug: "chikankari-straight-kurti",
        price: "1,899",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
        tag: "Bestseller",
    },
    {
        id: "3",
        name: "Block Print A-Line Kurti",
        slug: "block-print-aline-kurti",
        price: "1,199",
        originalPrice: "1,999",
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
        tag: "New",
    },
    {
        id: "4",
        name: "Embroidered Silk Kurti",
        slug: "embroidered-silk-kurti",
        price: "2,499",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=600&auto=format&fit=crop",
    },
    {
        id: "5",
        name: "Cotton Printed Kurti",
        slug: "cotton-printed-kurti",
        price: "999",
        originalPrice: "1,499",
        image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?q=80&w=600&auto=format&fit=crop",
        tag: "Sale",
    },
    {
        id: "6",
        name: "Georgette Party Kurti",
        slug: "georgette-party-kurti",
        price: "2,199",
        image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=600&auto=format&fit=crop",
        tag: "New",
    },
];

const tagColors: Record<string, string> = {
    New: "bg-pink-600 text-white",
    Bestseller: "bg-gray-900 text-white",
    Sale: "bg-red-500 text-white",
};

export function NewArrivals() {
    const scrollRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [products, setProducts] = useState<Product[]>(placeholderProducts);

    // Try to fetch real products
    useEffect(() => {
        async function fetchProducts() {
            try {
                const res = await fetch("/api/user/profile"); // just a health check
                // In future, replace with a proper /api/products?latest=true endpoint
            } catch (e) {
                // Use placeholders
            }
        }
    }, []);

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

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <p className="text-pink-600 font-medium text-xs uppercase tracking-widest mb-1.5">
                            ✦ Just Launched
                        </p>
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
                            New Arrivals
                        </h2>
                    </div>

                    {/* Desktop scroll arrows */}
                    <div className="hidden md:flex items-center gap-2">
                        <button
                            onClick={() => scroll("left")}
                            disabled={!canScrollLeft}
                            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-pink-300 hover:text-pink-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            onClick={() => scroll("right")}
                            disabled={!canScrollRight}
                            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:border-pink-300 hover:text-pink-600 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Horizontal scroll */}
                <div
                    ref={scrollRef}
                    className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-4 px-4 snap-x snap-mandatory"
                    style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/shop/${product.slug}`}
                            className="group flex-shrink-0 w-[160px] md:w-[240px] snap-start"
                        >
                            {/* Image */}
                            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-gray-100 mb-3">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 160px, 240px"
                                />

                                {/* Tag */}
                                {product.tag && (
                                    <span className={`absolute top-2.5 left-2.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full ${tagColors[product.tag] || "bg-gray-900 text-white"}`}>
                                        {product.tag}
                                    </span>
                                )}

                                {/* Wishlist */}
                                <button
                                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-400 hover:text-pink-600 opacity-0 group-hover:opacity-100 transition-all duration-200 shadow-sm"
                                    onClick={(e) => e.preventDefault()}
                                >
                                    <Heart className="w-4 h-4" />
                                </button>

                                {/* Quick add */}
                                <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                                    <button
                                        className="w-full py-2.5 bg-white/95 backdrop-blur-sm rounded-lg text-xs font-semibold text-gray-900 hover:bg-white flex items-center justify-center gap-1.5 shadow-lg"
                                        onClick={(e) => e.preventDefault()}
                                    >
                                        <ShoppingBag className="w-3.5 h-3.5" />
                                        Quick Add
                                    </button>
                                </div>
                            </div>

                            {/* Info */}
                            <h3 className="text-sm font-medium text-gray-900 line-clamp-1 group-hover:text-pink-600 transition-colors">
                                {product.name}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="text-sm font-bold text-gray-900">₹{product.price}</span>
                                {product.originalPrice && (
                                    <span className="text-xs text-gray-400 line-through">₹{product.originalPrice}</span>
                                )}
                            </div>
                        </Link>
                    ))}

                    {/* View All card */}
                    <Link
                        href="/shop"
                        className="flex-shrink-0 w-[160px] md:w-[240px] snap-start"
                    >
                        <div className="aspect-[3/4] rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-center hover:border-pink-300 transition-colors group mb-3">
                            <div className="w-12 h-12 rounded-full bg-pink-50 flex items-center justify-center mb-3 group-hover:bg-pink-100 transition-colors">
                                <ChevronRight className="w-5 h-5 text-pink-600" />
                            </div>
                            <p className="text-sm font-semibold text-gray-900">View All</p>
                            <p className="text-xs text-gray-400 mt-0.5">Explore Collection</p>
                        </div>
                    </Link>
                </div>
            </div>
        </section>
    );
}
