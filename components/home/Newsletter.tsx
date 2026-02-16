"use client";

import Link from "next/link";

export function Newsletter() {
    return (
        <section className="py-16 md:py-24 bg-gradient-to-b from-pink-50 to-white">
            <div className="container mx-auto px-4 text-center max-w-2xl">
                <div className="mb-6">
                    <span className="inline-flex items-center justify-center w-14 h-14 bg-pink-100 rounded-full mb-4">
                        <svg
                            className="w-6 h-6 text-pink-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
                            />
                        </svg>
                    </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">
                    Stay in the Loop
                </h2>
                <p className="text-gray-500 mb-8 max-w-md mx-auto">
                    Get exclusive access to new arrivals, special offers, and styling
                    tips delivered to your inbox.
                </p>
                <form
                    className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 px-5 py-3.5 rounded-full border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                    />
                    <button
                        type="submit"
                        className="px-7 py-3.5 bg-gray-900 text-white text-sm font-semibold rounded-full hover:bg-gray-800 transition-colors shrink-0"
                    >
                        Subscribe
                    </button>
                </form>
                <p className="text-xs text-gray-400 mt-4">
                    No spam, unsubscribe anytime. We respect your privacy.
                </p>
            </div>
        </section>
    );
}
