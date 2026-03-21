import Image from "next/image";
import Link from "next/link";

export function FeaturedBanner() {
    return (
        <section className="py-10 md:py-16 bg-background">
            <div className="container mx-auto px-4">
                <Link href="/shop" className="group block relative rounded-2xl md:rounded-3xl overflow-hidden">
                    {/* Full-width image banner */}
                    <div className="relative w-full aspect-[16/7] md:aspect-[21/7]">
                        <Image
                            src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?q=80&w=2000&auto=format&fit=crop"
                            alt="Artisan Collection"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="100vw"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/70 via-gray-900/40 to-transparent" />

                        {/* Content */}
                        <div className="absolute inset-0 flex items-center px-8 md:px-16 lg:px-24">
                            <div className="max-w-lg">
                                <span className="inline-block px-3 py-1 mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary-container bg-surface-container-lowest/10 backdrop-blur-sm rounded-full border border-white/15">
                                    Limited Edition
                                </span>
                                <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-3 leading-[1.1] tracking-[-0.02em]">
                                    Handcrafted<br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-container to-primary">Artisan Collection</span>
                                </h2>
                                <p className="text-white/70 text-sm md:text-base mb-6 max-w-sm leading-relaxed hidden md:block">
                                    Hand-embroidered pieces that tell a story of legacy craftsmanship.
                                </p>
                                <span className="inline-block px-8 py-3 bg-surface-container-lowest text-on-surface text-xs font-bold uppercase tracking-widest rounded-full group-hover:bg-primary-container group-hover:text-surface-container-lowest transition-colors shadow-lg">
                                    Shop Collection
                                </span>
                            </div>
                        </div>
                    </div>
                </Link>
            </div>
        </section>
    );
}
