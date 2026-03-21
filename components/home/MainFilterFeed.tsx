"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProducts, ProductFilters } from "@/app/actions/get-products";
import { ShoppingBag, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const TYPES = ["Short Kurti", "Long Kurti", "Kurta Set", "Pant", "Office Wear"];
const SIZES = ["S", "M", "L", "XL", "XXL"];
// Standard colors that match what the DB might have, rendered as simple swatches
const COLORS = [
    { name: "Pink", hex: "#ec4899" },
    { name: "Blue", hex: "#3b82f6" },
    { name: "Green", hex: "#10b981" },
    { name: "Yellow", hex: "#f59e0b" },
    { name: "Black", hex: "#000000" },
    { name: "White", hex: "#ffffff" },
];

export function MainFilterFeed() {
    const [products, setProducts] = useState<any[]>([]);
    const [filters, setFilters] = useState<ProductFilters>({
        tags: [],
        sizes: [],
        colors: []
    });
    const [loading, setLoading] = useState(true);
    const [hasMore, setHasMore] = useState(false);
    const [lastDocId, setLastDocId] = useState<string | null>(null);

    // Initial load and filter change load
    useEffect(() => {
        let isMounted = true;
        const loadInitial = async () => {
            setLoading(true);
            const res = await getProducts(null, 12, filters);
            if (isMounted) {
                setProducts(res.products);
                setLastDocId(res.lastDocId);
                setHasMore(res.hasMore);
                setLoading(false);
            }
        };
        loadInitial();
        return () => { isMounted = false; };
    }, [filters]);

    const loadMore = async () => {
        if (!hasMore || loading) return;
        setLoading(true);
        const res = await getProducts(lastDocId, 12, filters);
        setProducts(prev => [...prev, ...res.products]);
        setLastDocId(res.lastDocId);
        setHasMore(res.hasMore);
        setLoading(false);
    };

    const toggleFilter = (key: keyof ProductFilters, value: string) => {
        setFilters(prev => {
            const current = (prev[key] as string[]) || [];
            const updated = current.includes(value)
                ? current.filter(item => item !== value)
                : [...current, value];
            return { ...prev, [key]: updated };
        });
    };

    return (
        <section className="py-16 md:py-24 bg-background relative overflow-hidden border-t hairline-ghost-border mt-12">
            <div className="container mx-auto px-4 z-10 relative">
                
                {/* Header Sequence */}
                <div className="text-center mb-12">
                    <span className="inline-block py-1 px-3 mb-3 rounded-full bg-surface-container-low border hairline-ghost-border text-[10px] font-bold tracking-[0.2em] uppercase text-primary">
                        Curated For You
                    </span>
                    <h2 className="text-3xl md:text-5xl font-serif font-medium text-on-surface leading-tight tracking-[-0.02em]">
                        Shop The Collection
                    </h2>
                    <div className="h-1 w-20 bg-gradient-to-r from-primary to-primary-container rounded-full mt-4 mx-auto" />
                </div>

                {/* Sticky Filter Bar */}
                <div className="sticky top-16 z-40 bg-background/95 backdrop-blur-xl py-4 mb-10 -mx-4 px-4 md:mx-auto md:px-6 border-b hairline-ghost-border shadow-sm">
                    <div className="flex items-center md:justify-center gap-6 md:gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] snap-x pb-1">
                        
                        {/* Types / Tags */}
                        <div className="flex items-center gap-2 shrink-0 snap-start">
                            {TYPES.map(type => {
                                const isActive = filters.tags?.includes(type);
                                return (
                                    <button
                                        key={type}
                                        onClick={() => toggleFilter("tags", type)}
                                        className={cn(
                                            "px-5 py-2 text-xs font-semibold rounded-full transition-all border shrink-0",
                                            isActive 
                                                ? "bg-primary text-surface-container-lowest border-primary ambient-shadow"
                                                : "bg-surface-container-lowest text-on-surface hover:border-primary/30"
                                        )}
                                    >
                                        {type}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Divider */}
                        <div className="w-px h-8 bg-outline-variant/30 shrink-0 hidden md:block" />

                        {/* Size Selector */}
                        <div className="flex items-center gap-2 shrink-0 snap-start">
                            {SIZES.map(size => {
                                const isActive = filters.sizes?.includes(size);
                                return (
                                    <button
                                        key={size}
                                        onClick={() => toggleFilter("sizes", size)}
                                        className={cn(
                                            "w-9 h-9 flex items-center justify-center text-xs font-semibold rounded-full transition-all border shrink-0",
                                            isActive 
                                                ? "bg-primary text-surface-container-lowest border-primary ambient-shadow"
                                                : "bg-surface-container-lowest text-on-surface hover:border-primary/30"
                                        )}
                                    >
                                        {size}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Divider */}
                        <div className="w-px h-8 bg-outline-variant/30 shrink-0 hidden md:block" />

                        {/* Color Swatches */}
                        <div className="flex items-center gap-3 shrink-0 snap-start pr-4 md:pr-0">
                            {COLORS.map(color => {
                                const isActive = filters.colors?.includes(color.name);
                                return (
                                    <button
                                        key={color.name}
                                        onClick={() => toggleFilter("colors", color.name)}
                                        className={cn(
                                            "w-8 h-8 rounded-full transition-all flex items-center justify-center focus-visible:outline-none ring-offset-2 ring-offset-background shrink-0",
                                            isActive ? "ring-2 ring-primary scale-110" : "hover:scale-110 border border-black/10 shadow-sm"
                                        )}
                                        style={{ backgroundColor: color.hex }}
                                        title={color.name}
                                    />
                                );
                            })}
                        </div>

                    </div>
                </div>

                {/* Product Grid */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                        {products.map((product) => {
                            const displayImage = product.images?.[0] || product.image || "/placeholder.jpg";
                            const displayTag = product.tags?.[0] || product.tag;
                            const displayPrice = typeof product.price === 'number' ? product.price.toLocaleString("en-IN") : product.price;
                            const displayOriginalPrice = typeof product.originalPrice === 'number' ? product.originalPrice.toLocaleString("en-IN") : product.originalPrice;

                            return (
                                <Link
                                    key={product.id}
                                    href={`/shop/${product.slug}`}
                                    className="group flex flex-col"
                                >
                                    <div className="relative p-3 bg-surface-container-low rounded-[24px] transition-all duration-500 hover:bg-surface-container-lowest hover:ambient-shadow group-hover:scale-[1.02]">
                                        <div className="relative aspect-[3/4] overflow-hidden bg-rose-50"
                                            style={{ borderRadius: "20px 20px 12px 12px" }}
                                        >
                                            <Image
                                                src={displayImage}
                                                alt={product.name}
                                                fill
                                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                                sizes="(max-width: 768px) 50vw, 25vw"
                                            />
                                            {displayTag && (
                                                <span className="absolute top-3 left-3 px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm z-10 bg-surface-container-lowest text-on-surface hairline-ghost-border">
                                                    {displayTag}
                                                </span>
                                            )}
                                            <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 bg-gradient-to-t from-surface-container-lowest/95 via-surface-container-lowest/80 to-transparent pt-12">
                                                <div className="w-full py-3 bg-on-surface text-white rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-primary transition-colors flex items-center justify-center gap-2 ambient-shadow cursor-pointer">
                                                    <ShoppingBag className="w-3.5 h-3.5" />
                                                    View Details
                                                </div>
                                            </div>
                                        </div>
                                        <div className="pt-4 pb-2 px-1 text-center">
                                            <h3 className="font-serif text-lg text-on-surface truncate group-hover:text-primary transition-colors">
                                                {product.name}
                                            </h3>
                                            <div className="flex items-center justify-center gap-3 mt-1.5">
                                                <span className="text-sm font-bold text-on-surface tracking-[0.01em]">₹{displayPrice}</span>
                                                {displayOriginalPrice && (
                                                    <span className="text-xs text-on-surface/50 line-through decoration-outline-variant">₹{displayOriginalPrice}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <div className="py-24 text-center">
                        {loading ? (
                            <Loader2 className="w-8 h-8 animate-spin text-primary mx-auto" />
                        ) : (
                            <div className="max-w-md mx-auto">
                                <h3 className="text-xl font-serif text-on-surface mb-2">No products found</h3>
                                <p className="text-on-surface/50 text-sm">Try adjusting your filters to find what you're looking for.</p>
                                <Button 
                                    variant="outline" 
                                    className="mt-6"
                                    onClick={() => setFilters({ tags: [], sizes: [], colors: [] })}
                                >
                                    Clear Filters
                                </Button>
                            </div>
                        )}
                    </div>
                )}

                {/* Load More */}
                {hasMore && (
                    <div className="mt-16 text-center">
                        <Button
                            variant="default"
                            className="min-w-[200px]"
                            onClick={loadMore}
                            disabled={loading}
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                            Load More
                        </Button>
                    </div>
                )}
            </div>
        </section>
    );
}
