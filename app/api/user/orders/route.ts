import { auth } from "@/auth";
import { db } from "@/lib/firebase-admin";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const snapshot = await db
            .collection("orders")
            .where("userId", "==", session.user.id)
            .orderBy("createdAt", "desc")
            .get();

        const orders = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return NextResponse.json(orders);
    } catch (error: any) {
        console.error("Orders GET error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
