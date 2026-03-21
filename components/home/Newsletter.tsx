"use client";

import { Mail } from "lucide-react";

export function Newsletter() {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-surface-container-low to-background">
            <div className="container mx-auto px-4 text-center max-w-xl">
                <div className="mb-5">
                    <span className="inline-flex items-center justify-center w-14 h-14 bg-primary-container/20 rounded-full">
                        <Mail className="w-6 h-6 text-primary" strokeWidth={1.5} />
                    </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-on-surface mb-3 tracking-[-0.02em]">
                    Stay in the Loop
                </h2>
                <p className="text-on-surface/70 text-sm mb-8 max-w-sm mx-auto font-sans tracking-[0.01em]">
                    Get exclusive access to new arrivals, offers & styling tips.
                </p>
                <form
                    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 px-0 py-3.5 border-b border-b-outline-variant bg-transparent text-sm focus:outline-none focus:border-b-primary focus:ring-0 placeholder:text-on-surface/40 transition-colors"
                    />
                    <button
                        type="submit"
                        className="px-7 py-3.5 bg-gradient-to-r from-primary to-primary-container text-surface-container-lowest text-sm font-semibold rounded-full hover:opacity-90 transition-opacity shrink-0 border-0"
                    >
                        Subscribe
                    </button>
                </form>
                <p className="text-[11px] text-on-surface/40 mt-4 font-sans">
                    No spam ever. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
}
