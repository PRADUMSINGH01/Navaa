"use client";

import { Mail } from "lucide-react";

export function Newsletter() {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-rose-50/60 to-[#fefcfa]">
            <div className="container mx-auto px-4 text-center max-w-xl">
                <div className="mb-5">
                    <span className="inline-flex items-center justify-center w-14 h-14 bg-rose-100 rounded-full">
                        <Mail className="w-6 h-6 text-rose-500" strokeWidth={1.5} />
                    </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-medium text-gray-900 mb-3">
                    Stay in the Loop
                </h2>
                <p className="text-gray-500 text-sm mb-8 max-w-sm mx-auto">
                    Get exclusive access to new arrivals, offers & styling tips.
                </p>
                <form
                    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <input
                        type="email"
                        placeholder="Your email address"
                        className="flex-1 px-5 py-3.5 rounded-full border border-rose-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent placeholder:text-gray-400"
                    />
                    <button
                        type="submit"
                        className="px-7 py-3.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-rose-600 transition-colors shrink-0"
                    >
                        Subscribe
                    </button>
                </form>
                <p className="text-[11px] text-gray-400 mt-4">
                    No spam ever. Unsubscribe anytime.
                </p>
            </div>
        </section>
    );
}
