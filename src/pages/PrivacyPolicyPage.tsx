import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Fixed Brand Logo and TopBar */}
      <FixedBrandLogo />
      <TopBar onDark />
      {/* Spacer to offset fixed navbar height */}
      <div className="h-20" />

      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">Privacy Policy</h1>
        <p className="text-neutral-300 mb-8">
          At Volt Sports Pvt. Ltd., we are committed to protecting your privacy. This Privacy Policy outlines how we collect, use, disclose, and protect your personal information when you visit our website, use our services, or interact with us.
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Sharing of Information</h2>
          <p className="text-neutral-300 mb-3">We do not sell your personal data. We may share it with:</p>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300">
            <li>Delivery and logistics partners</li>
            <li>Payment processors</li>
            <li>Marketing and advertising partners (only with consent)</li>
            <li>Government or legal authorities when required by law</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Cookies and Tracking Technologies</h2>
          <p className="text-neutral-300">We use cookies and similar technologies to:</p>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300 mt-2">
            <li>Remember your preferences</li>
            <li>Analyze site traffic</li>
            <li>Improve user experience.</li>
          </ul>
          <p className="text-neutral-400 mt-2">(You may control cookie settings through your browser)</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Data Security</h2>
          <p className="text-neutral-300">We implement industry-standard security measures including:</p>
          <ul className="list-disc pl-6 space-y-1 text-neutral-300 mt-2">
            <li>SSL encryption</li>
            <li>Secure data storage</li>
            <li>Access control policies</li>
          </ul>
          <p className="text-neutral-300 mt-2">Despite our efforts, no system is 100% secure.</p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Links to other websites</h2>
          <p className="text-neutral-300">
            Our website may contain links to other websites that are not owned or controlled by us. Please be aware that we are not responsible for such other websites or third parties' privacy practices. We encourage you to be aware when you leave our website and read the privacy statements of each website that may collect personal information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-3">Information security</h2>
          <p className="text-neutral-300">
            We secure information you provide on computer servers in a controlled, secure environment, protected from unauthorized access, use, or disclosure. We keep reasonable administrative, technical, and physical safeguards to protect against unauthorized access, use, modification, and personal data disclosure in its control and custody. However, no data transmission over the Internet or wireless network can be guaranteed.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3">Contact information</h2>
          <p className="text-neutral-300">
            If you would like to contact us to understand more about this Policy or wish to contact us concerning any matter relating to individual rights and your Personal Information, you may send an email to <a className="underline hover:no-underline" href="mailto:CustomerCare@Voltsport.in">CustomerCare@Voltsport.in</a>.
          </p>
        </section>
      </div>

      <Footer />
    </main>
  );
}
