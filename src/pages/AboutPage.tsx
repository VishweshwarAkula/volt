import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";
import { Instagram } from "lucide-react";
import { GradientHeading } from "../components/ui/gradient-heading";

export default function AboutPage() {
  const instaUrl = "https://www.instagram.com/voltsport.in/?igsh=MWp1a2l0ODhxYWxqbA%3D%3D#";
  return (
    <main className="min-h-screen bg-black text-white">
      {/* Fixed Brand Logo and TopBar */}
      <FixedBrandLogo />
      <TopBar onDark />
      {/* Spacer to offset fixed navbar height */}
      <div className="h-20" />

      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <GradientHeading variant="light" size="xl" weight="bold" className="text-white">About Us</GradientHeading>
          <p className="mt-3 text-neutral-300 max-w-2xl mx-auto">
            Volt Sport is committed to building global-level products rooted in India—designed to elevate performance and inspire confidence.
          </p>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold mb-3">Vision</h2>
            <p className="text-neutral-300 leading-relaxed">
              As a brand we pledge to provide global level products which are rooted in India. Volt Sport envisions a future where athletes can enhance their performance through using our innovative and modern Sports gear which can compete with the best. We are dedicated to contributing positively to the sporting world, inspiring the next generation of athletes to pursue their passion with confidence.
            </p>
          </div>

          {/* Mission */}
          <div className="rounded-2xl border border-white/15 bg-white/5 p-6">
            <h2 className="text-2xl font-semibold mb-3">Mission</h2>
            <p className="text-neutral-300 leading-relaxed">
              Our mission is to provide athletes with cutting-edge modern and stylish products that enhance their performance without compromising on comfort or durability. We understand the unique demands of Sports and our products are designed and developed to support players in becoming their Best version, whether on the field or during training. With Volt Sport, athletes can embrace their passion for sports like never before.
            </p>
          </div>
        </div>

        {/* Discover more */}
        <div className="mt-12 text-center">
          <p className="text-neutral-300 mb-4">To discover more about us, follow us on Instagram</p>
          <a
            href={instaUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit our Instagram"
            className="inline-flex items-center gap-3 text-white/90 hover:text-white transition-colors"
          >
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 hover:bg-white/10">
              <Instagram size={22} />
            </span>
            <span className="underline underline-offset-4">instagram.com/voltsport.in</span>
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
