import Link from "next/link";

export function FeaturedBanner() {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 min-h-[320px] md:min-h-[400px] flex items-center">
                    {/* Decorative pattern */}
                    <div className="absolute inset-0 opacity-10">
                        <div
                            className="absolute inset-0"
                            style={{
                                backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
                                backgroundSize: "40px 40px",
                            }}
                        />
                    </div>

                    {/* Decorative pink circle */}
                    <div className="absolute -right-20 -top-20 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl" />
                    <div className="absolute -left-10 -bottom-10 w-60 h-60 bg-pink-600/10 rounded-full blur-3xl" />

                    <div className="relative z-10 px-8 md:px-16 py-12 max-w-2xl">
                        <span className="inline-block px-4 py-1.5 bg-pink-600/20 text-pink-400 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                            Limited Edition
                        </span>
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4 leading-tight">
                            Handcrafted
                            <br />
                            <span className="text-pink-400">Ethnic Elegance</span>
                        </h2>
                        <p className="text-gray-300 text-base md:text-lg mb-8 max-w-lg">
                            Discover our exclusive hand-embroidered collection. Each piece tells
                            a story of artisan craftsmanship and timeless beauty.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                href="/shop"
                                className="px-8 py-3.5 bg-pink-600 text-white font-semibold rounded-full hover:bg-pink-700 transition-all hover:shadow-lg hover:shadow-pink-600/25"
                            >
                                Shop Collection
                            </Link>
                            <Link
                                href="/about"
                                className="px-8 py-3.5 bg-white/10 text-white font-semibold rounded-full hover:bg-white/20 transition-all backdrop-blur-sm border border-white/10"
                            >
                                Our Story
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
