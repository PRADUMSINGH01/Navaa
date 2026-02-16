import { initializeApp, getApps, cert, getApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

const serviceAccount = {
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
};

export const firebaseAdmin =
    getApps().length === 0
        ? initializeApp(
            process.env.FIREBASE_PRIVATE_KEY
                ? {
                    credential: cert(serviceAccount),
                }
                : {}
        )
        : getApp();

export const adminAuth = getAuth(firebaseAdmin);
export const db = getFirestore(firebaseAdmin, "products");
