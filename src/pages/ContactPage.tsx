import { Mail, Phone, MapPin, Instagram } from "lucide-react";
import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";

export default function ContactPage() {
  const instaUrl = "https://www.instagram.com/voltsport.in/?igsh=MWp1a2l0ODhxYWxqbA%3D%3D#";
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Fixed Brand Logo and TopBar */}
      <FixedBrandLogo />
      <TopBar onDark />
      {/* Spacer to offset fixed navbar height */}
      <div className="h-20" />

      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">Contact us</h1>
        <p className="text-lg text-neutral-300 mb-12">We appreciate your interest and look forward for your Trade Enquiry.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Email */}
          <section className="rounded-2xl border border-white/15 p-6 bg-white/5">
            <div className="flex items-center gap-3 mb-4">
              <Mail className="text-white/90" size={22} />
              <h2 className="text-xl font-semibold">Email</h2>
            </div>
            <a href="mailto:Sales@VoltSport.in" className="text-blue-300 hover:underline break-all">Sales@VoltSport.in</a>
          </section>

          {/* Phone */}
          <section className="rounded-2xl border border-white/15 p-6 bg-white/5">
            <div className="flex items-center gap-3 mb-4">
              <Phone className="text-white/90" size={22} />
              <h2 className="text-xl font-semibold">For Trade Enquiry</h2>
            </div>
            <div className="space-y-1 text-neutral-200">
              <a href="tel:9582795009" className="block hover:underline">9582795009</a>
              <a href="tel:8800786189" className="block hover:underline">8800786189</a>
              <a href="tel:+911140113227" className="block hover:underline">011- 40113227</a>
            </div>
          </section>

          {/* Address */}
          <section className="rounded-2xl border border-white/15 p-6 md:col-span-2 bg-white/5">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="text-white/90" size={22} />
              <h2 className="text-xl font-semibold">Address</h2>
            </div>
            <address className="not-italic text-neutral-200 leading-relaxed">
              AB-1, 1st Floor, Community Centre, Safderjung Enclave (near Rajinder da dhaba)
              <br />
              New Delhi, India - 110029
            </address>
          </section>
        </div>

        {/* Socials */}
        <div className="mt-12">
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <a
            href={instaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Instagram"
            className="inline-flex items-center gap-3 text-white/90 hover:text-white transition-colors"
          >
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 hover:bg-white/10">
              <Instagram size={20} />
            </span>
            <span className="underline-offset-4 hover:underline">instagram.com/voltsport.in</span>
          </a>
        </div>
      </div>

      <Footer />
    </main>
  );
}
