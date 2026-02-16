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
            .collection("users")
            .doc(session.user.id)
            .collection("addresses")
            .orderBy("createdAt", "desc")
            .get();

        const addresses = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        }));

        return NextResponse.json(addresses);
    } catch (error: any) {
        console.error("Addresses GET error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function POST(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { name, phone, line1, line2, city, state, pincode, isDefault } = body;

        if (!name || !phone || !line1 || !city || !state || !pincode) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // If setting as default, unset other defaults
        if (isDefault) {
            const existing = await db
                .collection("users")
                .doc(session.user.id)
                .collection("addresses")
                .where("isDefault", "==", true)
                .get();

            const batch = db.batch();
            existing.docs.forEach((doc) => {
                batch.update(doc.ref, { isDefault: false });
            });
            await batch.commit();
        }

        const docRef = await db
            .collection("users")
            .doc(session.user.id)
            .collection("addresses")
            .add({
                name,
                phone,
                line1,
                line2: line2 || "",
                city,
                state,
                pincode,
                isDefault: isDefault || false,
                createdAt: new Date().toISOString(),
            });

        return NextResponse.json({ id: docRef.id, success: true });
    } catch (error: any) {
        console.error("Addresses POST error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function DELETE(request: Request) {
    try {
        const session = await auth();
        if (!session?.user?.id) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const addressId = searchParams.get("id");

        if (!addressId) {
            return NextResponse.json({ error: "Address ID required" }, { status: 400 });
        }

        await db
            .collection("users")
            .doc(session.user.id)
            .collection("addresses")
            .doc(addressId)
            .delete();

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Addresses DELETE error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
