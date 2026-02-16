import { db } from "@/lib/firebase-admin";
import Image from "next/image";
import Link from "next/link";

export const revalidate = 0;

async function getLatestProducts(limit = 5) {
    try {
        const snapshot = await db
            .collection("products")
            .orderBy("createdAt", "desc")
            .limit(limit)
            .get();
        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as any[];
    } catch (error) {
        console.error("Error fetching latest products:", error);
        return [];
    }
}

export async function LatestKurtis() {
    const products = await getLatestProducts(5);

    if (products.length === 0) {
        return null;
    }

    // Take the first product as the hero, rest as grid
    const hero = products[0];
    const grid = products.slice(1, 5);

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                {/* Section Header */}
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <p className="text-pink-600 font-medium text-sm uppercase tracking-widest mb-2">
                            Just Arrived
                        </p>
                        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
                            Latest Collection
                        </h2>
                    </div>
                    <Link
                        href="/shop"
                        className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-pink-600 transition-colors group"
                    >
                        View All
                        <svg
                            className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </Link>
                </div>

                {/* Bento Grid Layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[260px]">
                    {/* Hero Card - spans 2 cols & 2 rows */}
                    <Link
                        href={`/shop/${hero.slug}`}
                        className="relative col-span-2 row-span-2 rounded-2xl overflow-hidden group"
                    >
                        <div className="absolute inset-0 bg-gray-100">
                            {hero.images?.[0] ? (
                                <Image
                                    src={hero.images[0]}
                                    alt={hero.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    priority
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-400">
                                    No Image
                                </div>
                            )}
                        </div>
                        {/* Gradient overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                        {/* Badge */}
                        <div className="absolute top-4 left-4">
                            <span className="px-3 py-1 bg-pink-600 text-white text-xs font-bold uppercase rounded-full tracking-wider">
                                New
                            </span>
                        </div>
                        {/* Info */}
                        <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                            <p className="text-pink-300 text-xs font-medium uppercase tracking-widest mb-1">
                                {hero.category}
                            </p>
                            <h3 className="text-white text-xl md:text-2xl font-serif font-bold mb-1 line-clamp-2">
                                {hero.name}
                            </h3>
                            <p className="text-white/90 text-lg font-semibold">
                                ₹{hero.price}
                            </p>
                        </div>
                    </Link>

                    {/* Grid Cards */}
                    {grid.map((product, index) => (
                        <Link
                            key={product.id}
                            href={`/shop/${product.slug}`}
                            className="relative rounded-2xl overflow-hidden group"
                        >
                            <div className="absolute inset-0 bg-gray-100">
                                {product.images?.[0] ? (
                                    <Image
                                        src={product.images[0]}
                                        alt={product.name}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        sizes="(max-width: 768px) 50vw, 25vw"
                                    />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400 text-sm">
                                        No Image
                                    </div>
                                )}
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                                <h3 className="text-white text-sm font-semibold line-clamp-1">
                                    {product.name}
                                </h3>
                                <p className="text-white/80 text-sm font-medium">
                                    ₹{product.price}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Mobile View All */}
                <div className="mt-6 md:hidden text-center">
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors"
                    >
                        View All Collection
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5l7 7-7 7"
                            />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
