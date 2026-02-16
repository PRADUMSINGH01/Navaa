"use client";

import { Mail, Phone, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-[#fefcfa]">
            <div className="container mx-auto px-4 py-16 md:py-24 max-w-4xl">
                <div className="text-center mb-12">
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">Get in Touch</h1>
                    <p className="text-gray-500 max-w-md mx-auto">We&apos;d love to hear from you. Reach out with any questions, feedback, or just to say hello.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                                <Mail className="w-4 h-4 text-rose-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                                <a href="mailto:support@navaastore.com" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">support@navaastore.com</a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                                <Phone className="w-4 h-4 text-rose-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                                <a href="tel:+919876543210" className="text-sm text-gray-500 hover:text-rose-500 transition-colors">+91 98765 43210</a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                                <MapPin className="w-4 h-4 text-rose-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Address</h3>
                                <p className="text-sm text-gray-500">Navaa Store<br />Jaipur, Rajasthan<br />India</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                                <Clock className="w-4 h-4 text-rose-500" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-900 mb-1">Working Hours</h3>
                                <p className="text-sm text-gray-500">Mon – Sat: 10:00 AM – 6:00 PM IST<br />Sunday: Closed</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1.5">Full Name</label>
                            <input
                                id="name"
                                type="text"
                                placeholder="Your name"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                            <input
                                id="subject"
                                type="text"
                                placeholder="How can we help?"
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                            <textarea
                                id="message"
                                rows={5}
                                placeholder="Write your message here..."
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent resize-none"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3.5 bg-gray-900 text-white text-sm font-semibold rounded-xl hover:bg-rose-600 transition-colors"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
