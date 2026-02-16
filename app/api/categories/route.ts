import { NextResponse } from "next/server";
import { db } from "@/lib/firebase-admin";

export async function GET() {
    try {
        const snapshot = await db.collection("categories").get();

        const categories = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return NextResponse.json({ categories }, { status: 200 });
    } catch (error: any) {
        console.error("Error fetching categories:", error);
        return NextResponse.json(
            { error: "Failed to fetch categories", details: error.message },
            { status: 500 }
        );
    }
}
