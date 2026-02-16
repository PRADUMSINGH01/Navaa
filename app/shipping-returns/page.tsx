export const metadata = {
    title: "Shipping & Returns | Navaa Store",
    description: "Learn about Navaa Store's shipping policy, delivery times, and return & exchange process.",
};

export default function ShippingReturnsPage() {
    return (
        <main className="min-h-screen bg-[#fefcfa]">
            <div className="container mx-auto px-4 py-16 md:py-24 max-w-3xl">
                <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2">Shipping &amp; Returns</h1>
                <p className="text-sm text-gray-400 mb-10">Last updated: February 17, 2025</p>

                <div className="prose prose-gray max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-li:text-gray-600 prose-a:text-rose-600 prose-a:no-underline hover:prose-a:underline">

                    <h2>Shipping Policy</h2>

                    <h3>Delivery Coverage</h3>
                    <p>We currently ship to all serviceable pin codes across India. International shipping is not available at this time.</p>

                    <h3>Processing Time</h3>
                    <p>Orders are typically processed within 1–2 business days after payment confirmation. You will receive a confirmation email with tracking details once your order ships.</p>

                    <h3>Estimated Delivery</h3>
                    <table>
                        <thead>
                            <tr><th>Region</th><th>Estimated Time</th></tr>
                        </thead>
                        <tbody>
                            <tr><td>Metro Cities</td><td>3–5 business days</td></tr>
                            <tr><td>Tier 2 Cities</td><td>5–7 business days</td></tr>
                            <tr><td>Rural / Remote Areas</td><td>7–10 business days</td></tr>
                        </tbody>
                    </table>
                    <p>Delivery timelines may vary due to public holidays, weather, or logistics disruptions.</p>

                    <h3>Shipping Charges</h3>
                    <ul>
                        <li><strong>Free Shipping</strong> on orders above ₹999.</li>
                        <li>A flat shipping fee of ₹79 applies for orders below ₹999.</li>
                        <li>COD orders may incur an additional ₹49 handling charge.</li>
                    </ul>

                    <hr />

                    <h2>Return &amp; Exchange Policy</h2>

                    <h3>Eligibility</h3>
                    <p>We want you to love what you ordered. If something doesn&apos;t work out, we accept returns and exchanges under the following conditions:</p>
                    <ul>
                        <li>Request must be raised within <strong>7 days</strong> of delivery.</li>
                        <li>Product must be <strong>unused, unwashed</strong>, and in its <strong>original packaging</strong> with all tags attached.</li>
                        <li>Products ordered during <strong>sale or clearance</strong> are eligible for exchange only (no refunds).</li>
                    </ul>

                    <h3>Non-Returnable Items</h3>
                    <ul>
                        <li>Customized or personalized products.</li>
                        <li>Innerwear, lingerie, and accessories.</li>
                        <li>Items that have been altered, washed, or damaged by the customer.</li>
                    </ul>

                    <h3>How to Initiate a Return</h3>
                    <ol>
                        <li>Email us at <a href="mailto:support@navaastore.com">support@navaastore.com</a> with your <strong>Order ID</strong> and reason for return.</li>
                        <li>Our team will review and approve the request within 24–48 hours.</li>
                        <li>Once approved, a reverse pickup will be scheduled at your address.</li>
                    </ol>

                    <h3>Refund Process</h3>
                    <ul>
                        <li>Refunds are processed within <strong>7–10 business days</strong> after we receive and inspect the returned product.</li>
                        <li>Refunds will be credited to the original payment method.</li>
                        <li>COD refunds are processed via bank transfer (NEFT/UPI).</li>
                    </ul>

                    <h3>Damaged or Defective Products</h3>
                    <p>If you receive a damaged or defective item, please contact us within <strong>48 hours</strong> of delivery with photos. We will arrange a free replacement or full refund.</p>

                    <h2>Contact</h2>
                    <ul>
                        <li>Email: <a href="mailto:support@navaastore.com">support@navaastore.com</a></li>
                        <li>Phone: +91 98765 43210</li>
                        <li>Working hours: Mon–Sat, 10 AM – 6 PM IST</li>
                    </ul>
                </div>
            </div>
        </main>
    );
}
