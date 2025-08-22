import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";

export default function ReturnsRefundsPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Fixed Brand Logo and TopBar */}
      <FixedBrandLogo />
      <TopBar onDark />
      {/* Spacer to offset fixed navbar height */}
      <div className="h-20" />

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Returns & Refund Policy</h1>
        <p className="text-neutral-300 mb-8">
          At Volt Sport.in, we strive to ensure your satisfaction with every purchase. If you are not entirely satisfied with your order, we’re here to help.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">1. Eligibility for Returns</h2>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300">
            <li>Products can be returned within 7 days of delivery.</li>
          </ul>
          <p className="text-neutral-300 mt-3">To be eligible for a return:</p>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300 mt-2">
            <li>The item must be unused, unworn, and in its original packaging with tags intact.</li>
            <li>Proof of purchase (order ID, invoice) must be provided.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">2. Non-Returnable Items</h2>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300">
            <li>Customized or personalized items.</li>
            <li>Items marked as Discount or non-returnable on the product page.</li>
            <li>Products that show signs of usage or are damaged due to improper handling.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">3. Return Process</h2>
          <p className="text-neutral-300">To initiate a return :</p>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300 mt-2">
            <li>Email us at <a href="mailto:CustomerCare@voltsport.in" className="underline hover:no-underline">CustomerCare@voltsport.in</a> with your order number and reason for return.</li>
            <li>Our team will schedule a pickup or guide you through the self-shipping process.</li>
            <li>Once we receive and inspect the item, we’ll notify you of the approval or rejection of your return.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">4. Refunds</h2>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300">
            <li>If your return is approved, a refund will be processed:</li>
            <li className="ml-6">Online payments will be refunded to the original payment method within 7–10 business days</li>
            <li className="ml-6">Shipping charges are non-refundable unless the product is defective or the wrong item was delivered.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">5. Exchanges</h2>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300">
            <li>We offer replacements for defective or damaged products, subject to availability.</li>
            <li>To request an exchange, please write to us “CustomerCare@Voltsport.in “ within 48 hours of delivery.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">6. Cancellations</h2>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300">
            <li>Orders can be cancelled within 12 hours of placement or before dispatch, whichever is earlier.</li>
            <li>Once dispatched, the standard return process will apply.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Contact Us</h2>
          <p className="text-neutral-300">
            Further If you have any questions about our Returns and Refunds Policy, please contact us by e-mail <a href="mailto:CustomerCare@VoltSport.in" className="underline hover:no-underline">CustomerCare@VoltSport.in</a>
          </p>
        </section>
      </div>

      <Footer />
    </main>
  );
}
