import Link from "next/link";

export const metadata = {
    title: "Terms & Conditions | Navaa Store",
    description: "Read the terms and conditions that govern the use of the Navaa Store website and services.",
};

export default function TermsPage() {
    return (
        <main className="min-h-screen bg-[#fefcfa]">
            <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Terms &amp; Conditions</h1>
                <p className="text-sm text-gray-400 mb-10">Last updated: February 17, 2025</p>

                <div className="prose prose-gray max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600 prose-a:text-rose-600 prose-a:no-underline hover:prose-a:underline">

                    <h2>1. General</h2>
                    <p>Welcome to Navaa Store. By accessing or using our website, you agree to be bound by these Terms and Conditions. If you do not agree, please do not use our services.</p>

                    <h2>2. Eligibility</h2>
                    <p>You must be at least 18 years of age to make a purchase. By using our services, you represent that you meet this requirement.</p>

                    <h2>3. Products & Pricing</h2>
                    <ul>
                        <li>All product images are representative. Actual colors may vary slightly due to screen settings and photography.</li>
                        <li>Prices are listed in Indian Rupees (₹) and are inclusive of applicable taxes unless otherwise stated.</li>
                        <li>We reserve the right to modify prices at any time without prior notice. Orders placed before a price change will be honored at the original price.</li>
                    </ul>

                    <h2>4. Orders & Payment</h2>
                    <ul>
                        <li>Placing an order constitutes an offer to purchase. We reserve the right to accept or reject orders.</li>
                        <li>We accept payments via UPI, credit/debit cards, net banking, and Cash on Delivery (COD) where available.</li>
                        <li>COD orders may be subject to additional verification.</li>
                    </ul>

                    <h2>5. Shipping & Delivery</h2>
                    <ul>
                        <li>We ship across India. Estimated delivery times are 5–10 business days depending on your location.</li>
                        <li>Shipping charges, if any, will be displayed at checkout.</li>
                        <li>Delays due to unforeseen circumstances (weather, logistics) are beyond our control.</li>
                    </ul>

                    <h2>6. Returns & Exchanges</h2>
                    <ul>
                        <li>We accept returns within 7 days of delivery for unused, unwashed products in their original packaging.</li>
                        <li>Customized or personalized items are non-returnable.</li>
                        <li>To initiate a return, contact us at <a href="mailto:support@navaastore.com">support@navaastore.com</a> with your order number.</li>
                        <li>Refunds will be processed within 7–10 business days after we receive the returned item.</li>
                    </ul>

                    <h2>7. Intellectual Property</h2>
                    <p>All content on this website — including text, images, logos, graphics, and designs — is the property of Navaa Store and protected under applicable intellectual property laws. Reproduction without written consent is prohibited.</p>

                    <h2>8. User Accounts</h2>
                    <ul>
                        <li>You are responsible for maintaining the confidentiality of your account credentials.</li>
                        <li>You agree to notify us immediately of any unauthorized use of your account.</li>
                    </ul>

                    <h2>9. Limitation of Liability</h2>
                    <p>Navaa Store shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or products, to the fullest extent permitted by law.</p>

                    <h2>10. Governing Law</h2>
                    <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Jaipur, Rajasthan.</p>

                    <h2>11. Changes to Terms</h2>
                    <p>We reserve the right to update these terms at any time. Continued use of the website after changes constitutes acceptance of the revised terms.</p>

                    <h2>12. Contact</h2>
                    <p>For questions regarding these Terms &amp; Conditions:</p>
                    <ul>
                        <li>Email: <a href="mailto:support@navaastore.com">support@navaastore.com</a></li>
                        <li>Phone: +91 98765 43210</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}
