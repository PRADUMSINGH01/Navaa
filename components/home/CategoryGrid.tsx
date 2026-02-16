import { db } from "@/lib/firebase-admin";
import Image from "next/image";
import Link from "next/link";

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
        <section className="py-16 md:py-24 relative overflow-hidden" style={{ background: "#FBF7F2" }}>
            <div className="container mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-14">
                    <p
                        className="text-xs font-semibold uppercase tracking-[0.3em] mb-3"
                        style={{ color: "#B8946A" }}
                    >
                        Collections
                    </p>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900">
                        Shop by Category
                    </h2>
                    <div className="mx-auto mt-4 w-12 h-[2px] rounded-full" style={{ background: "#C9A87C" }} />
                </div>

                {/* Arch Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-8 max-w-5xl mx-auto">
                    {categories.slice(0, 4).map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/shop?category=${cat.name?.toLowerCase()}`}
                            className="group flex flex-col items-center"
                        >
                            {/* Outer arch frame */}
                            <div
                                className="w-full relative shadow-md group-hover:shadow-xl transition-shadow duration-500"
                                style={{
                                    aspectRatio: "3/4.5",
                                    borderRadius: "50% 50% 8px 8px",
                                    padding: "8px",
                                    background: "linear-gradient(180deg, #D4B896 0%, #C9A87C 50%, #B8946A 100%)",
                                }}
                            >
                                {/* Inner arch with image */}
                                <div
                                    className="relative w-full h-full overflow-hidden"
                                    style={{ borderRadius: "50% 50% 4px 4px" }}
                                >
                                    {cat.image ? (
                                        <Image
                                            src={cat.image}
                                            alt={cat.name}
                                            fill
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                            sizes="(max-width: 768px) 50vw, 25vw"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-amber-200" />
                                    )}

                                    {/* Bottom gradient for text readability */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                </div>
                            </div>

                            {/* Category name below */}
                            <h3 className="mt-4 text-sm md:text-base font-serif font-bold text-gray-900 text-center group-hover:text-pink-700 transition-colors">
                                {cat.name}
                            </h3>
                            <p className="text-[11px] text-gray-400 mt-0.5 uppercase tracking-wider">
                                Explore →
                            </p>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
