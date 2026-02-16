"use client";

import { SessionProvider } from "next-auth/react";
import { AuthProvider } from "@/lib/auth-context"; // Keep if user still checks it, but we are moving to Session

export function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider>
            {/* We can keep AuthProvider if there are other components dependent on it, 
            but ideal to migrate away. For now, wrapping both to avoid breaking changes. */}
            <AuthProvider>
                {children}
            </AuthProvider>
        </SessionProvider>
    );
}
