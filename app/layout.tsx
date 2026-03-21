import type { Metadata } from "next";
import { Inter, Noto_Serif } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { MobileNav } from "@/components/layout/MobileNav";
import { Footer } from "@/components/layout/Footer";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const notoSerif = Noto_Serif({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-noto-serif" });

export const metadata: Metadata = {
  title: "Navaa Store — Ethnic Elegance for the Modern Woman",
  description: "Shop handcrafted Kurtis, Kurta Sets, and ethnic wear from Rajasthan. Free shipping on orders above ₹999.",
};

import { AuthProvider } from "@/lib/auth-context";

import { Providers } from "./providers";
import { Toaster } from "@/components/ui/sonner";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${inter.className} ${notoSerif.variable} font-sans antialiased text-on-surface bg-background`}>
        <Providers>
          <Navbar />
          <main className="pb-16 md:pb-0 min-h-screen">
            {children}
          </main>
          <Footer />
          <MobileNav />
          <Toaster />
        </Providers>

      </body>
    </html>
  );
}

