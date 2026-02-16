import { NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get("category");

        let query: FirebaseFirestore.Query = db.collection("products");

        if (category) {
            query = query.where("category", "==", category);
        }

        const snapshot = await query.orderBy("createdAt", "desc").get();

        const products = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return NextResponse.json({ products }, { status: 200 });
    } catch (error: any) {
        console.error("Error fetching products:", error);
        return NextResponse.json(
            { error: "Failed to fetch products", details: error.message },
            { status: 500 }
        );
    }
}
