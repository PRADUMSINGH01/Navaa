import Link from "next/link";

export const metadata = {
    title: "Privacy Policy | Navaa Store",
    description: "Learn how Navaa Store collects, uses, and protects your personal information.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="min-h-screen bg-[#fefcfa]">
            <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Privacy Policy</h1>
                <p className="text-sm text-gray-400 mb-10">Last updated: February 17, 2025</p>

                <div className="prose prose-gray max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600 prose-a:text-rose-600 prose-a:no-underline hover:prose-a:underline">

                    <h2>1. Information We Collect</h2>
                    <p>When you visit our website or make a purchase, we collect certain information to process your orders and improve your shopping experience:</p>
                    <ul>
                        <li><strong>Personal Information:</strong> Name, email address, phone number, shipping and billing address.</li>
                        <li><strong>Payment Information:</strong> Payment details are processed securely through our payment gateway. We do not store credit/debit card numbers on our servers.</li>
                        <li><strong>Usage Data:</strong> Pages visited, time spent on the website, referring URLs, and device information.</li>
                        <li><strong>Cookies:</strong> We use cookies to enhance your browsing experience and remember your preferences.</li>
                    </ul>

                    <h2>2. How We Use Your Information</h2>
                    <ul>
                        <li>To process and fulfill your orders.</li>
                        <li>To communicate order updates, delivery status, and customer support.</li>
                        <li>To personalize your shopping experience and show relevant products.</li>
                        <li>To send promotional offers and newsletters (only with your consent).</li>
                        <li>To improve our website, products, and services.</li>
                        <li>To comply with legal obligations.</li>
                    </ul>

                    <h2>3. Information Sharing</h2>
                    <p>We do not sell, trade, or rent your personal information. We may share data with:</p>
                    <ul>
                        <li><strong>Logistics Partners:</strong> To deliver your orders (name, address, phone number).</li>
                        <li><strong>Payment Processors:</strong> To securely process transactions.</li>
                        <li><strong>Analytics Services:</strong> To understand website usage (anonymized data).</li>
                        <li><strong>Legal Authorities:</strong> When required by law or to protect our rights.</li>
                    </ul>

                    <h2>4. Data Security</h2>
                    <p>We implement industry-standard security measures including SSL encryption, secure payment processing, and restricted access to personal data. However, no method of transmission over the Internet is 100% secure.</p>

                    <h2>5. Your Rights</h2>
                    <p>You have the right to:</p>
                    <ul>
                        <li>Access, update, or delete your personal information.</li>
                        <li>Opt out of marketing communications at any time.</li>
                        <li>Request a copy of the data we hold about you.</li>
                        <li>Withdraw consent for data processing.</li>
                    </ul>

                    <h2>6. Cookies</h2>
                    <p>We use essential cookies for website functionality and analytics cookies to understand traffic. You can manage cookie preferences through your browser settings.</p>

                    <h2>7. Third-Party Links</h2>
                    <p>Our website may contain links to external sites. We are not responsible for their privacy practices. We encourage you to review their privacy policies.</p>

                    <h2>8. Changes to This Policy</h2>
                    <p>We may update this policy periodically. Changes will be posted on this page with an updated revision date.</p>

                    <h2>9. Contact Us</h2>
                    <p>If you have questions about this Privacy Policy, please contact us:</p>
                    <ul>
                        <li>Email: <a href="mailto:support@navaastore.com">support@navaastore.com</a></li>
                        <li>Phone: +91 98765 43210</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}
