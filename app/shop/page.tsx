import { Suspense } from "react";
import { db } from "@/lib/firebase-admin";
import { ShopContent } from "@/components/shop/ShopContent";
import { getProducts } from "@/app/actions/get-products";

export const revalidate = 0;

async function getCategories() {
    try {
        const categoriesSnapshot = await db.collection("categories").get();
        return categoriesSnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        })) as any[];
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
}

export default async function ShopPage(props: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
    const searchParams = await props.searchParams;
    const categoryParam = searchParams.category;
    const categories = typeof categoryParam === 'string'
        ? [categoryParam]
        : Array.isArray(categoryParam)
            ? categoryParam
            : undefined;

    const [productsData, allCategories] = await Promise.all([
        getProducts(null, 12, { category: categories as string[] | undefined }),
        getCategories(),
    ]);

    return (
        <div className="min-h-screen bg-[#fefcfa]">
            {/* Luxe Hero Banner */}
            <div className="relative overflow-hidden">
                {/* Soft gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50/60 to-orange-50/30" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(236,72,153,0.08),transparent)]" />

                <div className="relative container mx-auto px-4 py-14 md:py-20 text-center">
                    {/* Decorative line */}
                    <div className="flex items-center justify-center gap-3 mb-5">
                        <span className="h-px w-8 bg-pink-300" />
                        <span className="text-[10px] font-medium tracking-[0.3em] uppercase text-pink-500">
                            ✦ Curated for Her ✦
                        </span>
                        <span className="h-px w-8 bg-pink-300" />
                    </div>

                    <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 mb-4 tracking-tight leading-tight">
                        Our Collection
                    </h1>

                    <p className="text-gray-500 text-sm md:text-base max-w-lg mx-auto leading-relaxed italic">
                        Handpicked ethnic elegance — kurtis, sarees & sets crafted to make every woman shine.
                    </p>

                    {/* Category quick links */}
                    {allCategories.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-2 mt-8">
                            {allCategories.slice(0, 5).map((cat) => (
                                <span
                                    key={cat.id}
                                    className="px-4 py-1.5 text-xs font-medium text-rose-700 bg-white/80 backdrop-blur-sm border border-rose-100 rounded-full hover:bg-rose-50 hover:border-rose-200 transition-all cursor-pointer capitalize"
                                >
                                    {(cat.name || cat.slug || cat.id).replace("-", " ")}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Bottom decorative border */}
                <div className="h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent" />
            </div>

            <div className="container mx-auto px-4 py-8 md:py-10">
                <Suspense>
                    <ShopContent
                        initialProducts={productsData.products}
                        categories={allCategories}
                        initialLastDocId={productsData.lastDocId}
                    />
                </Suspense>
            </div>
        </div>
    );
}
