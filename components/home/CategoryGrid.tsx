import { db } from "@/lib/firebase-admin";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

async function getCategories() {
    try {
        const snapshot = await db.collection("categories").limit(6).get();
        return snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as any[];
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
}

const defaultCategories = [
    {
        id: "1",
        name: "Kurtis",
        image: "https://images.unsplash.com/photo-1614886137484-30d3f1f86ff0?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: "2",
        name: "Kurta Sets",
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: "3",
        name: "Bottom Wear",
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    },
    {
        id: "4",
        name: "Dupattas",
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop",
    },
];

export async function CategoryGrid() {
    const dbCategories = await getCategories();
    const categories = dbCategories.length > 0 ? dbCategories : defaultCategories;

    return (
        <section className="py-20 md:py-28 bg-background relative overflow-hidden">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-rose-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
            <div className="absolute -bottom-32 left-20 w-80 h-80 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

            <div className="container mx-auto px-4 relative z-10">
                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <span className="inline-block py-1 px-3 rounded-full bg-surface-container-low text-primary text-[10px] font-bold tracking-[0.2em] uppercase border hairline-ghost-border">
                        Jaipur Edit
                    </span>
                    <h2 className="text-4xl md:text-6xl font-serif font-medium text-on-surface leading-tight tracking-[-0.02em]">
                        The <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">Royal</span> Collection
                    </h2>
                    <p className="max-w-md mx-auto text-on-surface/80 italic font-serif">
                        Inspired by the timeless architecture of the Hawa Mahal
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
                    {categories.slice(0, 4).map((cat, i) => (
                        <Link
                            key={cat.id}
                            href={`/shop?category=${cat.name?.toLowerCase()}`}
                            className="group flex flex-col items-center"
                        >
                            {/* Jharokha Card */}
                            <div className="relative w-full aspect-[3/4.5] transition-all duration-500 hover:-translate-y-2">

                                {/* 1. The Decorative Border/Frame (Behind) */}
                                <div className="absolute inset-0 bg-surface-container-lowest rounded-[2rem] border hairline-ghost-border ambient-shadow transition-all duration-500 group-hover:bg-surface-container-low"></div>

                                {/* 2. The Inner Image Container with Arch */}
                                <div className="absolute inset-3 bottom-12 overflow-hidden bg-rose-50"
                                    style={{
                                        borderRadius: "100px 100px 12px 12px"
                                    }}
                                >
                                    {/* Mughal Arch SVG Mask Overlay */}
                                    <div className="absolute top-0 left-0 right-0 h-full w-full pointer-events-none z-20 border-[6px] border-white"
                                        style={{
                                            borderRadius: "100px 100px 12px 12px"
                                        }}
                                    ></div>

                                    {cat.image ? (
                                        <Image
                                            src={cat.image}
                                            alt={cat.name}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                            sizes="(max-width: 768px) 50vw, 25vw"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-tr from-rose-100 to-orange-50" />
                                    )}

                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                </div>

                                {/* 3. Label Section (Bottom) */}
                                <div className="absolute bottom-0 left-0 right-0 h-12 flex items-center justify-center">
                                    <h3 className="text-lg font-serif font-bold text-on-surface group-hover:text-primary transition-colors">
                                        {cat.name}
                                    </h3>
                                </div>

                                {/* 4. Floating 'Cusp' decorative element at top of arch */}
                                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-8 h-8 bg-surface-container-lowest rotate-45 transform translate-y-1/2 z-30 shadow-sm group-hover:ambient-shadow transition-shadow">
                                    <div className="absolute inset-1.5 border hairline-ghost-border"></div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <Link href="/shop" className="inline-flex items-center gap-2 group">
                        <span className="w-12 h-[1px] bg-primary-container group-hover:w-16 transition-all duration-300"></span>
                        <span className="text-primary uppercase tracking-widest text-xs font-bold">View All Collections</span>
                        <span className="w-12 h-[1px] bg-primary-container group-hover:w-16 transition-all duration-300"></span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
