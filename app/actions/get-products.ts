"use server";

import { db } from "@/lib/firebase-admin";

export interface ProductFilters {
    category?: string[];
    priceRange?: { min: number; max: number }[];
    colors?: string[];
    sizes?: string[];
    tags?: string[];
    sort?: string;
    search?: string;
}

export async function getProducts(
    lastDocId: string | null = null,
    limit: number = 12,
    filters: ProductFilters = {}
) {
    try {
        let query: FirebaseFirestore.Query = db.collection("products");

        // ─── Filtering ────────────────────────────────────────────────────────

        // 1. Category Filter
        if (filters.category && filters.category.length > 0) {
            query = query.where("category", "in", filters.category);
        }

        // 2. Tags/Colors/Sizes (Array-Contains)
        // Firestore limits usually to one array-contains. We prioritize Tags, then Colors, then Sizes.
        if (filters.tags && filters.tags.length > 0) {
            query = query.where("tags", "array-contains-any", filters.tags);
        } else if (filters.colors && filters.colors.length > 0) {
            query = query.where("colors", "array-contains-any", filters.colors);
        } else if (filters.sizes && filters.sizes.length > 0) {
            query = query.where("sizes", "array-contains-any", filters.sizes);
        }

        // 3. Sorting
        let orderByField = "createdAt";
        let orderDirection: "asc" | "desc" = "desc";
        let shouldSort = true;

        if (filters.sort) {
            switch (filters.sort) {
                case "price-low":
                    orderByField = "price";
                    orderDirection = "asc";
                    break;
                case "price-high":
                    orderByField = "price";
                    orderDirection = "desc";
                    break;
                case "name-az":
                    orderByField = "name";
                    orderDirection = "asc";
                    break;
                case "name-za":
                    orderByField = "name";
                    orderDirection = "desc";
                    break;
                case "newest":
                    orderByField = "createdAt";
                    orderDirection = "desc";
                    break;
                default:
                    orderByField = "createdAt";
                    orderDirection = "desc";
                    break;
            }
        } else {
            // Default behavior:
            // If we are filtering by category or tags, avoid default sorting by createdAt
            // to prevent "Missing Index" errors in Firestore.
            if ((filters.category && filters.category.length > 0) || (filters.tags && filters.tags.length > 0)) {
                shouldSort = false;
            }
        }

        if (shouldSort) {
            query = query.orderBy(orderByField, orderDirection);
        }

        // Secondary sort for stable pagination
        if (shouldSort && orderByField !== "id") {
            // Use __name__ or id. For simplicity and environment safety, we can use createdAt as secondary if needed, 
            // but ID is safest. 
            // Note: Firestore requires composite index for this. 
            // We'll skip explicit secondary for ID to avoid "Missing Index" errors in dev without setup, 
            // unless strictly necessary. Collisions on price/name are possible though.
        }

        // ─── Pagination ───────────────────────────────────────────────────────
        if (lastDocId) {
            const lastDoc = await db.collection("products").doc(lastDocId).get();
            if (lastDoc.exists) {
                query = query.startAfter(lastDoc);
            }
        }

        const snapshot = await query.limit(limit).get();

        let products = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                // Ensure createdAt is serialized
                createdAt: data.createdAt?.toDate ? data.createdAt.toDate().toISOString() : new Date().toISOString()
            };
        });

        // ─── In-Memory Filtering (for what Firestore missed) ─────────
        // If we filtered by Tags, we might still need to filter by Colors/Sizes if both were requested
        if (filters.tags && filters.tags.length > 0) {
            if (filters.colors && filters.colors.length > 0) {
                products = products.filter((p: any) => p.colors?.some((c: string) => filters.colors?.includes(c)));
            }
            if (filters.sizes && filters.sizes.length > 0) {
                products = products.filter((p: any) => p.sizes?.some((s: string) => filters.sizes?.includes(s)));
            }
        } else if (filters.colors && filters.colors.length > 0) {
            if (filters.sizes && filters.sizes.length > 0) {
                products = products.filter((p: any) => p.sizes?.some((s: string) => filters.sizes?.includes(s)));
            }
        }

        // Search
        if (filters.search) {
            const q = filters.search.toLowerCase();
            products = products.filter((p: any) =>
                p.name?.toLowerCase().includes(q) ||
                p.category?.toLowerCase().includes(q)
            );
        }

        // Price Range
        if (filters.priceRange && filters.priceRange.length > 0) {
            products = products.filter((p: any) => {
                const price = Number(p.price);
                return filters.priceRange?.some(range => price >= range.min && price <= range.max);
            });
        }

        const lastVisible = snapshot.docs[snapshot.docs.length - 1];

        return {
            products: products as any[],
            lastDocId: lastVisible ? lastVisible.id : null,
            hasMore: snapshot.docs.length === limit
        };
    } catch (error) {
        console.error("Error fetching products:", error);
        return { products: [], lastDocId: null, hasMore: false };
    }
}
