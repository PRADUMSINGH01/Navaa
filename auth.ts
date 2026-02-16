import NextAuth from "next-auth";
import { FirestoreAdapter } from "@auth/firebase-adapter";
import { firebaseAdmin, adminAuth } from "@/lib/firebase-admin";
import { authConfig } from "./auth.config";
import Credentials from "next-auth/providers/credentials";


export const { handlers, auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [
        ...authConfig.providers,
        Credentials({
            credentials: {
                idToken: {},
            },
            authorize: async (credentials) => {
                if (credentials.idToken) {
                    try {
                        const decoded = await adminAuth.verifyIdToken(credentials.idToken as string);
                        return {
                            id: decoded.uid,
                            name: decoded.phone_number || decoded.email || "User",
                            email: decoded.email,
                            image: decoded.picture,
                        };
                    } catch (error) {
                        console.error("Firebase token verification failed:", error);
                        return null;
                    }
                }
                return null;
            },
        }),
    ],
    adapter: FirestoreAdapter(firebaseAdmin),
    session: { strategy: "jwt" }, // Required for Middleware to work with Edge Runtime + DB Adapter
    callbacks: {
        ...authConfig.callbacks,
        async session({ session, token }) {
            if (session.user && token.sub) {
                session.user.id = token.sub;
            }
            return session;
        }
    }

});
