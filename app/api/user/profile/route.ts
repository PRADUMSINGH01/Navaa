import { auth } from "@/auth";
import { db } from "@/lib/firebase-admin";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const userDoc = await db.collection("users").doc(session.user.id).get();

        if (!userDoc.exists) {
            // Return default profile from session
            return NextResponse.json({
                id: session.user.id,
                name: session.user.name || "",
                email: session.user.email || "",
                phone: session.user.name || "", // phone stored as name during phone auth
            });
        }

        return NextResponse.json({ id: userDoc.id, ...userDoc.data() });
    } catch (error: any) {
        console.error("Profile GET error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { name, email } = body;

        await db.collection("users").doc(session.user.id).set(
            {
                name: name || "",
                email: email || "",
                updatedAt: new Date().toISOString(),
            },
            { merge: true }
        );

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Profile PUT error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
