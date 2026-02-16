import Link from "next/link";
import { Instagram, Facebook, Twitter } from "lucide-react";

const footerLinks = {
    shop: [
        { label: "All Products", href: "/shop" },
        { label: "New Arrivals", href: "/shop?sort=newest" },
        { label: "Kurtis", href: "/shop?category=Kurtis" },
        { label: "Kurta Sets", href: "/shop?category=Kurta%20Sets" },
    ],
    support: [
        { label: "Contact Us", href: "/contact" },
        { label: "Shipping & Returns", href: "/shipping-returns" },
        { label: "FAQs", href: "/contact" },
        { label: "Track Order", href: "/account" },
    ],
    company: [
        { label: "About Us", href: "/contact" },
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms & Conditions", href: "/terms" },
    ],
};

const socials = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
];

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            {/* Main footer */}
            <div className="container mx-auto px-4 pt-16 pb-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="text-2xl font-serif font-bold tracking-tight mb-4 block">
                            NAVAA
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
                            Curated ethnic elegance for the modern woman. Celebrating tradition with handcrafted collections from Rajasthan.
                        </p>
                        <div className="flex gap-3">
                            {socials.map((s) => (
                                <Link
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-rose-500 hover:text-white transition-colors"
                                >
                                    <s.icon className="w-4 h-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Shop */}
                    <div>
                        <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">Shop</h3>
                        <ul className="space-y-2.5">
                            {footerLinks.shop.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-sm text-gray-400 hover:text-rose-400 transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">Support</h3>
                        <ul className="space-y-2.5">
                            {footerLinks.support.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-sm text-gray-400 hover:text-rose-400 transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-gray-300">Company</h3>
                        <ul className="space-y-2.5">
                            {footerLinks.company.map((link) => (
                                <li key={link.label}>
                                    <Link href={link.href} className="text-sm text-gray-400 hover:text-rose-400 transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-gray-800">
                <div className="container mx-auto px-4 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Navaa Store. All rights reserved.</p>
                    <div className="flex gap-5 text-xs text-gray-500">
                        <Link href="/terms" className="hover:text-rose-400 transition-colors">Terms</Link>
                        <Link href="/privacy-policy" className="hover:text-rose-400 transition-colors">Privacy</Link>
                        <Link href="/shipping-returns" className="hover:text-rose-400 transition-colors">Shipping</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
