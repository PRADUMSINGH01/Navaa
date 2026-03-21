import { Suspense } from "react";
import { db } from "@/lib/firebase-admin";
import { ProductDetails } from "@/components/shop/ProductDetails";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductCard } from "@/components/products/ProductCard";

export const revalidate = 60; // Revalidate every minute

async function getProduct(slug: string) {
    try {
        const snapshot = await db.collection("products")
            .where("slug", "==", slug)
            .limit(1)
            .get();

        if (snapshot.empty) {
            return null;
        }

        const doc = snapshot.docs[0];
        return {
            id: doc.id,
            ...doc.data()
        } as any;
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

async function getRelatedProducts(currentId: string, category?: string) {
    try {
        // Simple logic: fetch recent products, client-side filter for now since Firestore random is hard
        const snapshot = await db.collection("products")
            .orderBy("createdAt", "desc")
            .limit(10)
            .get();

        const products = snapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as any))
            .filter(p => p.id !== currentId)
            .slice(0, 4);

        return products;
    } catch (error) {
        console.error("Error fetching related products:", error);
        return [];
    }
}

async function RelatedProducts({ currentProductId, currentCategory }: { currentProductId: string, currentCategory?: string }) {
    const related = await getRelatedProducts(currentProductId, currentCategory);

    if (related.length === 0) return null;

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {related.map((prod) => (
                <ProductCard key={prod.id} {...prod} />
            ))}
        </div>
    );
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-background">
                <h1 className="text-2xl font-serif text-on-surface mb-4">Product Not Found</h1>
                <Link href="/shop" className="text-primary hover:underline">
                    Back to Shop
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background">
            {/* Header / Nav Area */}
            <div className="sticky top-16 z-40 bg-background/90 backdrop-blur-xl border-b hairline-ghost-border">
                <div className="container mx-auto px-4 h-14 flex items-center">
                    <Link
                        href="/shop"
                        className="flex items-center gap-2 text-sm font-medium text-on-surface/70 hover:text-primary transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Back to Shop
                    </Link>
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 md:py-16">
                <Suspense fallback={<div className="h-96 w-full flex items-center justify-center text-rose-300">Loading details...</div>}>
                    <ProductDetails product={product} />
                </Suspense>

                {/* Related Products Section */}
                <div className="mt-24 border-t hairline-ghost-border pt-16">
                    <h2 className="text-2xl md:text-3xl font-serif font-medium text-on-surface mb-8 text-center tracking-tight">
                        You May Also Like
                    </h2>
                    <Suspense fallback={<div className="h-64 flex items-center justify-center">Loading recommendations...</div>}>
                        <RelatedProducts currentProductId={product.id} currentCategory={product.category} />
                    </Suspense>
                </div>
            </div>
        </div>
    );
}
