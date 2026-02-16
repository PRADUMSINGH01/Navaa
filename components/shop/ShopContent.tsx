"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/products/ProductCard";
import { getProducts } from "@/app/actions/get-products";
import {
    SlidersHorizontal,
    X,
    ChevronDown,
    ChevronUp,
    Search,
    LayoutGrid,
    Grid3X3,
    Check,
    Sparkles,
    Loader2
} from "lucide-react";

interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    originalPrice?: number;
    images?: string[];
    category: string;
    description?: string;
    tags?: string[];
    colors?: string[];
    sizes?: string[];
    createdAt?: string;
}

interface Category {
    id: string;
    name: string;
    slug?: string;
}

interface ShopContentProps {
    initialProducts: Product[];
    categories: Category[];
    initialLastDocId: string | null;
}

const SORT_OPTIONS = [
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "name-az", label: "Name: A-Z" },
    { value: "name-za", label: "Name: Z-A" },
];

const PRICE_RANGES = [
    { label: "Under ₹999", min: 0, max: 999 },
    { label: "₹1,000 – ₹1,999", min: 1000, max: 1999 },
    { label: "₹2,000 – ₹3,999", min: 2000, max: 3999 },
    { label: "₹4,000 – ₹5,999", min: 4000, max: 5999 },
    { label: "Above ₹6,000", min: 6000, max: Infinity },
];

const COLORS = [
    { name: "Red", hex: "#ef4444" },
    { name: "Blue", hex: "#3b82f6" },
    { name: "Green", hex: "#16a34a" },
    { name: "Pink", hex: "#ec4899" },
    { name: "Yellow", hex: "#eab308" },
    { name: "Black", hex: "#171717" },
    { name: "White", hex: "#ffffff" },
    { name: "Maroon", hex: "#7f1d1d" },
    { name: "Gold", hex: "#ca8a04" },
    { name: "Purple", hex: "#9333ea" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "Free Size"];

const TAGS = ["New Arrivals", "Bestseller", "Sale", "Wedding", "Office Wear", "Casual", "Festive"];

function parsePrice(price: string | number): number {
    return Number(String(price).replace(/[^0-9.]/g, "")) || 0;
}

export function ShopContent({ initialProducts, categories, initialLastDocId }: ShopContentProps) {
    const searchParams = useSearchParams();

    // Data State
    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [lastDocId, setLastDocId] = useState<string | null>(initialLastDocId);
    const [loadingMore, setLoadingMore] = useState(false);
    const [hasMore, setHasMore] = useState(!!initialLastDocId);

    // Observer Ref
    const observerTarget = useRef<HTMLDivElement>(null);

    // Filter State
    const [search, setSearch] = useState("");
    const [selectedCategories, setSelectedCategories] = useState<string[]>(() => {
        const cat = searchParams.get("category");
        return cat ? [cat] : [];
    });
    const [selectedPriceRanges, setSelectedPriceRanges] = useState<number[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const [sortBy, setSortBy] = useState("newest");
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [gridCols, setGridCols] = useState<3 | 4>(3);

    const [openSections, setOpenSections] = useState({
        categories: true,
        price: true,
        colors: true,
        sizes: false,
        tags: false,
    });

    // Load More Logic
    const loadMoreProducts = useCallback(async () => {
        if (loadingMore || !hasMore || !lastDocId) return;

        setLoadingMore(true);
        try {
            const { products: newProducts, lastDocId: newLastDocId, hasMore: newHasMore } = await getProducts(lastDocId, 12);

            setProducts(prev => {
                // Avoid duplicates just in case
                const existingIds = new Set(prev.map(p => p.id));
                const uniqueNewProducts = newProducts.filter(p => !existingIds.has(p.id));
                return [...prev, ...uniqueNewProducts];
            });
            setLastDocId(newLastDocId);
            setHasMore(newHasMore);
        } catch (error) {
            console.error("Failed to load more products", error);
        } finally {
            setLoadingMore(false);
        }
    }, [lastDocId, hasMore, loadingMore]);

    // Intersection Observer
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !loadingMore) {
                    loadMoreProducts();
                }
            },
            { threshold: 0.1 } // Trigger when 10% of the target is visible
        );

        if (observerTarget.current) {
            observer.observe(observerTarget.current);
        }

        return () => {
            if (observerTarget.current) {
                observer.unobserve(observerTarget.current);
            }
        };
    }, [hasMore, loadingMore, loadMoreProducts]);


    const toggleSection = (key: keyof typeof openSections) => {
        setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const toggleFilter = <T,>(item: T, current: T[], setter: (val: T[]) => void) => {
        setter(current.includes(item) ? current.filter((i) => i !== item) : [...current, item]);
    };

    const clearAll = useCallback(() => {
        setSelectedCategories([]);
        setSelectedPriceRanges([]);
        setSelectedColors([]);
        setSelectedSizes([]);
        setSelectedTags([]);
        setSearch("");
        setSortBy("newest");
    }, []);

    const activeFilterCount =
        selectedCategories.length +
        selectedPriceRanges.length +
        selectedColors.length +
        selectedSizes.length +
        selectedTags.length +
        (search ? 1 : 0);

    // ─── Filtering & Sorting ─────────────────────────────────────────────
    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (search.trim()) {
            const q = search.trim().toLowerCase();
            result = result.filter(
                (p) =>
                    p.name?.toLowerCase().includes(q) ||
                    p.category?.toLowerCase().includes(q) ||
                    p.tags?.some((t) => t.toLowerCase().includes(q))
            );
        }

        if (selectedCategories.length > 0) {
            result = result.filter((p) =>
                selectedCategories.some(
                    (c) =>
                        p.category?.toLowerCase() === c.toLowerCase() ||
                        p.category?.toLowerCase() === c.replace(/\s+/g, "-").toLowerCase()
                )
            );
        }

        if (selectedPriceRanges.length > 0) {
            result = result.filter((p) => {
                const price = parsePrice(p.price);
                return selectedPriceRanges.some((ri) => {
                    const range = PRICE_RANGES[ri];
                    return price >= range.min && price <= range.max;
                });
            });
        }

        if (selectedColors.length > 0) {
            result = result.filter((p) =>
                p.colors?.some((c) => selectedColors.includes(c))
            );
        }

        if (selectedSizes.length > 0) {
            result = result.filter((p) =>
                p.sizes?.some((s) => selectedSizes.includes(s))
            );
        }

        if (selectedTags.length > 0) {
            result = result.filter((p) =>
                p.tags?.some((t) => selectedTags.includes(t))
            );
        }

        switch (sortBy) {
            case "price-low":
                result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
                break;
            case "price-high":
                result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
                break;
            case "name-az":
                result.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
                break;
            case "name-za":
                result.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
                break;
        }

        return result;
    }, [products, search, selectedCategories, selectedPriceRanges, selectedColors, selectedSizes, selectedTags, sortBy]);

    // ─── Filter Accordion Section ────────────────────────────────────────
    const FilterSection = ({
        title,
        sectionKey,
        children,
    }: {
        title: string;
        sectionKey: keyof typeof openSections;
        children: React.ReactNode;
    }) => (
        <div className="border-t border-rose-100/60 py-4">
            <button
                onClick={() => toggleSection(sectionKey)}
                className="flex items-center justify-between w-full text-left group"
            >
                <h4 className="text-[11px] font-semibold text-gray-800 uppercase tracking-[0.15em] group-hover:text-rose-600 transition-colors">
                    {title}
                </h4>
                {openSections[sectionKey] ? (
                    <ChevronUp className="w-3.5 h-3.5 text-rose-300 group-hover:text-rose-500 transition-colors" />
                ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-rose-300 group-hover:text-rose-500 transition-colors" />
                )}
            </button>
            {openSections[sectionKey] && (
                <div className="mt-3 space-y-1">{children}</div>
            )}
        </div>
    );

    // ─── Filter Panel ────────────────────────────────────────────────────
    const FilterPanel = () => (
        <div>
            {/* Search */}
            <div className="pb-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-300" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 text-sm border border-rose-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 transition-all bg-white placeholder:text-rose-300"
                    />
                    {search && (
                        <button
                            onClick={() => setSearch("")}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-400 hover:text-rose-600"
                        >
                            <X className="w-3.5 h-3.5" />
                        </button>
                    )}
                </div>
            </div>

            {/* Categories */}
            <FilterSection title="Categories" sectionKey="categories">
                {categories.map((cat) => {
                    const catName = cat.name || cat.slug || cat.id;
                    const isActive = selectedCategories.some(
                        (c) => c.toLowerCase() === catName.toLowerCase()
                    );
                    const count = products.filter(
                        (p) =>
                            p.category?.toLowerCase() === catName.toLowerCase() ||
                            p.category?.toLowerCase() === (cat.slug || "").toLowerCase()
                    ).length;
                    return (
                        <button
                            key={cat.id}
                            onClick={() =>
                                toggleFilter(catName, selectedCategories, setSelectedCategories)
                            }
                            className={`flex items-center justify-between w-full px-2.5 py-2 rounded-lg text-sm transition-all ${isActive
                                ? "text-rose-700 font-medium bg-rose-50"
                                : "text-gray-600 hover:bg-rose-50/50 hover:text-gray-800"
                                }`}
                        >
                            <div className="flex items-center gap-2.5">
                                <div
                                    className={`w-4 h-4 rounded-md flex items-center justify-center transition-all ${isActive
                                        ? "bg-rose-500 border-rose-500 shadow-sm shadow-rose-200"
                                        : "border border-gray-300 bg-white"
                                        }`}
                                >
                                    {isActive && <Check className="w-3 h-3 text-white" />}
                                </div>
                                <span className="capitalize">{catName.replace("-", " ")}</span>
                            </div>
                            <span className="text-[10px] text-rose-400 font-medium bg-rose-50 px-1.5 py-0.5 rounded-full">
                                {count}
                            </span>
                        </button>
                    );
                })}
            </FilterSection>

            {/* Price */}
            <FilterSection title="Price Range" sectionKey="price">
                {PRICE_RANGES.map((range, i) => {
                    const isActive = selectedPriceRanges.includes(i);
                    return (
                        <button
                            key={i}
                            onClick={() =>
                                toggleFilter(i, selectedPriceRanges, setSelectedPriceRanges)
                            }
                            className={`flex items-center w-full px-2.5 py-2 rounded-lg text-sm transition-all ${isActive
                                ? "text-rose-700 font-medium bg-rose-50"
                                : "text-gray-600 hover:bg-rose-50/50 hover:text-gray-800"
                                }`}
                        >
                            <div className="flex items-center gap-2.5">
                                <div
                                    className={`w-4 h-4 rounded-md flex items-center justify-center transition-all ${isActive
                                        ? "bg-rose-500 border-rose-500 shadow-sm shadow-rose-200"
                                        : "border border-gray-300 bg-white"
                                        }`}
                                >
                                    {isActive && <Check className="w-3 h-3 text-white" />}
                                </div>
                                {range.label}
                            </div>
                        </button>
                    );
                })}
            </FilterSection>

            {/* Colors */}
            <FilterSection title="Colors" sectionKey="colors">
                <div className="flex flex-wrap gap-2 pt-1">
                    {COLORS.map((color) => {
                        const isActive = selectedColors.includes(color.name);
                        return (
                            <button
                                key={color.name}
                                onClick={() =>
                                    toggleFilter(color.name, selectedColors, setSelectedColors)
                                }
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all hover:scale-110 ${isActive
                                    ? "ring-2 ring-offset-2 ring-rose-400 scale-110"
                                    : "shadow-inner"
                                    } ${color.name === "White" ? "border border-gray-200" : ""}`}
                                style={{ backgroundColor: color.hex }}
                                title={color.name}
                            >
                                {isActive && (
                                    <Check
                                        className={`w-3.5 h-3.5 drop-shadow-sm ${color.name === "White" || color.name === "Yellow"
                                            ? "text-gray-900"
                                            : "text-white"
                                            }`}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </FilterSection>

            {/* Sizes */}
            <FilterSection title="Sizes" sectionKey="sizes">
                <div className="grid grid-cols-4 gap-2">
                    {SIZES.map((size) => {
                        const isActive = selectedSizes.includes(size);
                        return (
                            <button
                                key={size}
                                onClick={() =>
                                    toggleFilter(size, selectedSizes, setSelectedSizes)
                                }
                                className={`py-2 text-xs font-medium rounded-lg border transition-all ${isActive
                                    ? "bg-rose-500 text-white border-rose-500 shadow-sm shadow-rose-200"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-rose-200 hover:text-rose-600"
                                    } ${size === "Free Size" ? "col-span-2" : ""}`}
                            >
                                {size}
                            </button>
                        );
                    })}
                </div>
            </FilterSection>

            {/* Tags */}
            <FilterSection title="Collections" sectionKey="tags">
                <div className="flex flex-wrap gap-1.5">
                    {TAGS.map((tag) => {
                        const isActive = selectedTags.includes(tag);
                        return (
                            <button
                                key={tag}
                                onClick={() =>
                                    toggleFilter(tag, selectedTags, setSelectedTags)
                                }
                                className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${isActive
                                    ? "bg-rose-500 text-white border-rose-500 shadow-sm"
                                    : "bg-white text-gray-600 border-gray-200 hover:border-rose-200 hover:text-rose-600 hover:bg-rose-50"
                                    }`}
                            >
                                {tag}
                            </button>
                        );
                    })}
                </div>
            </FilterSection>

            {/* Clear All */}
            {activeFilterCount > 0 && (
                <div className="border-t border-rose-100/60 pt-4 mt-1">
                    <button
                        onClick={clearAll}
                        className="w-full py-2.5 text-sm font-semibold text-rose-600 hover:text-white border border-rose-200 rounded-xl hover:bg-rose-500 hover:border-rose-500 transition-all duration-300"
                    >
                        Clear All Filters
                    </button>
                </div>
            )}
        </div>
    );

    // ─── Active Filter Pills ─────────────────────────────────────────────
    const ActiveFilters = () => (
        <div className="flex flex-wrap items-center gap-2 mb-5">
            {search && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                    &ldquo;{search}&rdquo;
                    <button onClick={() => setSearch("")} className="hover:text-gray-900">
                        <X className="w-3 h-3" />
                    </button>
                </span>
            )}
            {selectedCategories.map((c) => (
                <span
                    key={c}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-full border border-rose-100"
                >
                    {c.replace("-", " ")}
                    <button
                        onClick={() =>
                            toggleFilter(c, selectedCategories, setSelectedCategories)
                        }
                        className="hover:text-rose-900"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            {selectedPriceRanges.map((i) => (
                <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-full border border-rose-100"
                >
                    {PRICE_RANGES[i].label}
                    <button
                        onClick={() =>
                            toggleFilter(i, selectedPriceRanges, setSelectedPriceRanges)
                        }
                        className="hover:text-rose-900"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            {selectedColors.map((c) => (
                <span
                    key={c}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-full border border-rose-100"
                >
                    <span
                        className="w-3 h-3 rounded-full border border-rose-200"
                        style={{
                            backgroundColor: COLORS.find((co) => co.name === c)?.hex || c,
                        }}
                    />
                    {c}
                    <button
                        onClick={() => toggleFilter(c, selectedColors, setSelectedColors)}
                        className="hover:text-rose-900"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            {selectedSizes.map((s) => (
                <span
                    key={s}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-full border border-rose-100"
                >
                    Size: {s}
                    <button
                        onClick={() => toggleFilter(s, selectedSizes, setSelectedSizes)}
                        className="hover:text-rose-900"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            {selectedTags.map((t) => (
                <span
                    key={t}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 text-rose-700 text-xs font-medium rounded-full border border-rose-100"
                >
                    {t}
                    <button
                        onClick={() => toggleFilter(t, selectedTags, setSelectedTags)}
                        className="hover:text-rose-900"
                    >
                        <X className="w-3 h-3" />
                    </button>
                </span>
            ))}
            <button
                onClick={clearAll}
                className="text-xs text-gray-400 hover:text-rose-500 underline underline-offset-2 ml-1 transition-colors"
            >
                Clear all
            </button>
        </div>
    );

    return (
        <>
            {/* Mobile Filter Drawer */}
            {mobileFiltersOpen && (
                <div className="fixed inset-0 z-50 md:hidden">
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setMobileFiltersOpen(false)}
                    />
                    <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-[#fefcfa] shadow-2xl overflow-y-auto flex flex-col animate-in slide-in-from-right duration-300">
                        <div className="sticky top-0 bg-[#fefcfa] border-b border-rose-100 px-5 py-4 flex items-center justify-between z-10">
                            <h3 className="font-serif font-semibold text-gray-900 text-lg flex items-center gap-2">
                                Filters
                                {activeFilterCount > 0 && (
                                    <span className="text-[10px] bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold">
                                        {activeFilterCount}
                                    </span>
                                )}
                            </h3>
                            <button
                                onClick={() => setMobileFiltersOpen(false)}
                                className="p-1.5 rounded-full hover:bg-rose-50 transition-colors"
                            >
                                <X className="w-5 h-5 text-gray-500" />
                            </button>
                        </div>
                        <div className="p-5 flex-1 overflow-y-auto">
                            <FilterPanel />
                        </div>
                        <div className="sticky bottom-0 bg-[#fefcfa] border-t border-rose-100 p-4">
                            <button
                                onClick={() => setMobileFiltersOpen(false)}
                                className="w-full py-3.5 bg-rose-500 text-white text-sm font-semibold rounded-xl hover:bg-rose-600 transition-colors active:scale-[0.98] shadow-lg shadow-rose-200"
                            >
                                Show {filteredProducts.length} Results
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex gap-8">
                {/* Desktop Sidebar */}
                <aside className="hidden md:block w-[260px] shrink-0">
                    <div className="sticky top-24 bg-white rounded-2xl border border-rose-100/60 p-5 shadow-sm max-h-[calc(100vh-8rem)] overflow-y-auto">
                        <FilterPanel />
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 min-w-0">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between mb-6 pb-4 border-b border-rose-100/60">
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setMobileFiltersOpen(true)}
                                className="md:hidden flex items-center gap-2 px-4 py-2.5 border border-rose-200 rounded-xl text-sm font-medium text-gray-700 hover:border-rose-300 hover:text-rose-600 hover:bg-rose-50 transition-all"
                            >
                                <SlidersHorizontal className="w-4 h-4" />
                                Filters
                                {activeFilterCount > 0 && (
                                    <span className="bg-rose-500 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                                        {activeFilterCount}
                                    </span>
                                )}
                            </button>

                            <p className="text-sm text-gray-500">
                                <span className="font-semibold text-gray-800">
                                    {filteredProducts.length}
                                </span>{" "}
                                {filteredProducts.length === 1 ? "product" : "products"}
                            </p>
                        </div>

                        <div className="flex items-center gap-3">
                            {/* Grid toggle */}
                            <div className="hidden md:flex items-center border border-rose-100 rounded-lg overflow-hidden">
                                <button
                                    onClick={() => setGridCols(3)}
                                    className={`p-2 transition-all ${gridCols === 3
                                        ? "bg-rose-500 text-white"
                                        : "text-rose-300 hover:text-rose-500 hover:bg-rose-50"
                                        }`}
                                >
                                    <Grid3X3 className="w-4 h-4" />
                                </button>
                                <button
                                    onClick={() => setGridCols(4)}
                                    className={`p-2 transition-all ${gridCols === 4
                                        ? "bg-rose-500 text-white"
                                        : "text-rose-300 hover:text-rose-500 hover:bg-rose-50"
                                        }`}
                                >
                                    <LayoutGrid className="w-4 h-4" />
                                </button>
                            </div>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="px-3 py-2.5 text-sm border border-rose-100 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-rose-200 focus:border-rose-300 cursor-pointer text-gray-700"
                            >
                                {SORT_OPTIONS.map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {activeFilterCount > 0 && <ActiveFilters />}

                    {/* Product Grid */}
                    <div
                        className={`grid grid-cols-2 gap-4 md:gap-6 ${gridCols === 3
                            ? "md:grid-cols-3"
                            : "md:grid-cols-3 lg:grid-cols-4"
                            }`}
                    >
                        {filteredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                slug={product.slug}
                                price={product.price}
                                originalPrice={product.originalPrice}
                                image={product.images?.[0] as string}
                                category={product.category}
                                tags={product.tags}
                                colors={product.colors}
                            />
                        ))}
                    </div>

                    {/* Infinite Scroll Trigger */}
                    {hasMore && (
                        <div
                            ref={observerTarget}
                            className="flex justify-center items-center py-10 w-full"
                        >
                            {loadingMore ? (
                                <div className="flex flex-col items-center gap-2">
                                    <Loader2 className="w-6 h-6 animate-spin text-rose-500" />
                                    <span className="text-xs text-gray-400 font-medium tracking-wide uppercase">Loading more styles...</span>
                                </div>
                            ) : (
                                <div className="h-4" />
                            )}
                        </div>
                    )}

                    {/* Empty State */}
                    {filteredProducts.length === 0 && !loadingMore && (
                        <div className="text-center py-24">
                            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-rose-50 to-pink-50 flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <Sparkles className="w-10 h-10 text-rose-300" />
                            </div>
                            <h3 className="text-2xl font-serif font-semibold text-gray-900 mb-2">
                                No products found
                            </h3>
                            <p className="text-sm text-gray-500 mb-8 max-w-xs mx-auto leading-relaxed">
                                We couldn&apos;t find anything matching your filters. Try adjusting your search or explore our collections.
                            </p>
                            <button
                                onClick={clearAll}
                                className="px-8 py-3 text-sm font-semibold text-white bg-rose-500 hover:bg-rose-600 rounded-xl transition-all shadow-lg shadow-rose-200 active:scale-[0.98]"
                            >
                                Clear All Filters
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
