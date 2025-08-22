import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import FixedBrandLogo from '../components/ui/FixedBrandLogo';
import TopBar from '../components/ui/TopBar';
import Footer from '../components/ui/Footer';
import { GradientHeading } from '../components/ui/gradient-heading';
import TiltCard from '../components/ui/TiltCard';
import SpotlightCard from '../components/ui/SpotlightCard';

const HomePage: React.FC = () => {
  const [navOnDark, setNavOnDark] = useState(false);
  const [bootLoading, setBootLoading] = useState(true);
  const [bootProgress, setBootProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const [bootDoneScheduled, setBootDoneScheduled] = useState(false);
  const blackSectionRef = useRef<HTMLDivElement | null>(null);

  // Scroll listener to toggle nav color when overlapping black section
  useEffect(() => {
    const onScroll = () => {
      const navHeight = 80;
      const section = blackSectionRef.current;
      if (section) {
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        const y = window.scrollY + navHeight;
        setNavOnDark(y >= top && y < bottom);
      }

      // Animate global background gradient position
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const scrollProgress = Math.min(window.scrollY / maxScroll, 1);
      const gradientContainer = document.getElementById('gradient-container');
      if (gradientContainer) {
        const xPos = scrollProgress * 100;
        const yPos = scrollProgress * 100;
        (gradientContainer as HTMLElement).style.backgroundPosition = `${xPos}% ${yPos}%`;
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Boot loader: animate progress and wait until hero image is ready
  const bootCompletedRef = useRef(false);
  useEffect(() => {
    if (bootCompletedRef.current) return; // do not restart once completed
    const duration = 1500;
    const start = Date.now();
    let raf = 0;
    const tick = () => {
      if (bootCompletedRef.current) return; // stop ticking if completed
      const elapsed = Date.now() - start;
      const timePct = Math.min(100, Math.round((elapsed / duration) * 100));
      const pct = heroLoaded ? timePct : Math.min(timePct, 99);
      setBootProgress(pct);
      if (pct >= 100 && heroLoaded && !bootDoneScheduled) {
        setBootProgress(100);
        bootCompletedRef.current = true;
        setBootDoneScheduled(true);
        setTimeout(() => {
          setFadeOut(true);
          setTimeout(() => setBootLoading(false), 250);
        }, 300);
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [heroLoaded]);

  // Preload hero image
  useEffect(() => {
    const heroSrc = '/image-removebg-preview (2) (1).png';
    const img = new Image();
    const fallbackTimer = setTimeout(() => setHeroLoaded(true), 2000);
    img.onload = () => {
      setHeroLoaded(true);
      clearTimeout(fallbackTimer);
    };
    img.onerror = () => {
      setHeroLoaded(true);
      clearTimeout(fallbackTimer);
    };
    img.src = heroSrc;
    return () => clearTimeout(fallbackTimer);
  }, []);

  if (bootLoading) {
    return (
      <div className={`fixed inset-0 z-[60] grid place-items-center bg-black transition-opacity duration-300 ${fadeOut ? 'opacity-0' : 'opacity-100'}`}>
        <div className="flex flex-col items-center gap-6">
          <img
            src="/volt_logo (1).jpg"
            alt="Volt logo"
            className="h-24 md:h-28 w-auto rounded-xl drop-shadow-[0_0_20px_rgba(255,255,255,0.25)] animate-pulse"
          />
          <div className="w-[240px] md:w-[320px] h-2 bg-white/10 overflow-hidden">
            <div className="h-full bg-white transition-[width] duration-200 ease-out" style={{ width: `${bootProgress}%` }} />
          </div>
          <span className="text-base md:text-xl text-neutral-200 tracking-wide">{bootProgress >= 99 ? 100 : Math.floor(bootProgress / 10) * 10}%</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Fixed Brand Logo and TopBar */}
      <FixedBrandLogo />
      <TopBar onDark={navOnDark} />
      <div className="h-20" />

      {/* Hero centered heading with overlaid shoe image */}
      <div className="flex items-center justify-center min-h-[60vh] mt-8">
        <div className="relative">
          {/* Hero video border (16:9, rounded, glass overlay, inner cutout) */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[92vw] max-w-5xl rounded-3xl pt-[56.25%] z-10">
            <div className="absolute inset-0 rounded-3xl overflow-hidden shadow-xl shadow-black/20">
              <video
                src="/1857976_International_Cricket_Stadium_Wankhede_Stadium_3840x2160.mp4"
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
              {/* Glass overlay (minimal blur) */}
              <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-white/30 bg-white/10 backdrop-blur-none" />
              {/* Inner cutout to show only the video border (match outside gradient background) */}
              <div className="absolute inset-2 md:inset-4 rounded-2xl bg-transparent" />
            </div>
          </div>
          <GradientHeading variant="secondary" size="xxl" weight="base" className="relative z-30 mb-2 -ml-2 md:-ml-14">
            <span className="font-syne text-white inline-flex items-baseline gap-6 md:gap-8">
              <span>Always</span>
              <span aria-hidden className="opacity-60">.....</span>
              <span>Ready</span>
            </span>
          </GradientHeading>
          {/* Decorative ball image: left of and slightly below the "Always" text (above heading) */}
          <img
            src="/ball.png"
            alt="Cricket ball"
            loading="eager"
            decoding="async"
            className="w-24 h-24 md:w-32 md:h-32 object-contain absolute left-[-96px] md:left-[-128px] top-[62%] md:top-[70%] -translate-y-1/2 z-40"
            aria-hidden
          />
          <img
            src="/image-removebg-preview (2) (1).png"
            alt="Decorative image"
            loading="eager"
            decoding="async"
            className="w-64 h-64 md:w-[400px] md:h-[400px] object-contain absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
          />
        </div>
      </div>

      {/* Minimal down arrow to black section */}
      <div className="w-full flex justify-center mt-8 mb-6 relative z-30 pointer-events-auto">
        <a
          href="#next-section"
          aria-label="Scroll down"
          onClick={(e) => {
            e.preventDefault();
            const el = blackSectionRef.current || document.getElementById('next-section');
            if (el && 'scrollIntoView' in el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            else window.scrollBy({ top: 480, left: 0, behavior: 'smooth' });
          }}
          className="group inline-flex items-center justify-center p-2.5 rounded-full bg-black/30 text-white/90 hover:bg-black/40 transition-colors backdrop-blur-sm ring-1 ring-black/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/50 cursor-pointer"
          role="button"
        >
          <ChevronDown size={28} className="transition-transform duration-200 group-hover:translate-y-0.5 drop-shadow-md" />
        </a>
      </div>

      {/* Black content section */}
      <div id="next-section" ref={blackSectionRef} className="w-full bg-black text-white pt-20 pb-10 mt-40">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          {/* Catalogue heading */}
          <div className="text-center mb-8">
            <GradientHeading variant="light" size="xl" weight="bold" className="text-white mb-2">
              Product catalouge
            </GradientHeading>
            <p className="text-neutral-200 text-xl md:text-2xl">Engineered in germany</p>
          </div>

          {/* Product cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            <TiltCard maxTilt={5} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <img
                src="/whatsapp-image-2025-04-22-at-10.35.40-am-d951ZRE8RkuOaLXG (1).jpg"
                alt="Product catalogue 1"
                className="w-full h-64 md:h-80 rounded-xl object-cover"
              />
              <div className="text-center">
                <p className="text-white font-semibold">V12 220BR White/Blue</p>
                <p className="text-neutral-300">MRP - Rs 3499/-</p>
              </div>
              <div className="flex justify-center">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center rounded-lg bg-white text-black px-4 py-2 text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Add to cart
                </Link>
              </div>
            </TiltCard>
            <TiltCard maxTilt={5} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-3">
              <img
                src="/whatsapp-image-2025-04-22-at-10.35.41-am-mP4ObXPoGbtDvERv (1) (1).jpg"
                alt="Product catalogue 2"
                className="w-full h-64 md:h-80 rounded-xl object-cover"
              />
              <div className="text-center">
                <p className="text-white font-semibold">V12 220 TG White / Teal</p>
                <p className="text-neutral-300">MRP - Rs 3499/-</p>
              </div>
              <div className="flex justify-center">
                <Link
                  to="/shop"
                  className="inline-flex items-center justify-center rounded-lg bg-white text-black px-4 py-2 text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Add to cart
                </Link>
              </div>
            </TiltCard>
          </div>

          {/* Features section */}
          <div className="text-center mb-6">
            <GradientHeading variant="light" size="lg" weight="bold" className="text-white">
              Features
            </GradientHeading>
            <p className="text-neutral-300 max-w-3xl mx-auto px-2">
              Designed for cricket athletes: responsive cushioning for long spells, reinforced toe for explosive sprints,
              and all-surface traction for sharp turns on turf and matting. Built to perform through every over.
            </p>
          </div>

          {/* Features grid with side image */}
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="/whatsapp-image-2025-04-22-at-10.35.40-am-d951ZRE8RkuOaLXG (1).jpg"
                alt="Volt V12 Blue — built for cricket performance"
                className="w-full max-w-md mx-auto object-contain rounded-2xl"
              />
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SpotlightCard className="min-h-[200px] p-6">
                  <h3 className="text-lg font-bold mb-3 text-white">Enhanced Traction Control</h3>
                  <p className="text-gray-300 text-sm">Blade shaped grooves ensure pressure distribution and superior traction for every step.</p>
                </SpotlightCard>
                <SpotlightCard className="min-h-[200px] p-6">
                  <h3 className="text-lg font-bold mb-3 text-white">Wider Toe Design</h3>
                  <p className="text-gray-300 text-sm">Introducing our innovative wide toe design, which enhances stability and comfort with every step.</p>
                </SpotlightCard>
                <SpotlightCard className="min-h-[200px] p-6">
                  <h3 className="text-lg font-bold mb-3 text-white">Cushioned Comfort</h3>
                  <p className="text-gray-300 text-sm">Engineered EVA midsole deliver exceptional cushioning and comfort throughout the day.</p>
                </SpotlightCard>
                <SpotlightCard className="min-h-[200px] p-6">
                  <h3 className="text-lg font-bold mb-3 text-white">Support & Durability</h3>
                  <p className="text-gray-300 text-sm">Reinforced toe cap and full rubber outsole for lasting Strength and Stability.</p>
                </SpotlightCard>
              </div>
            </div>
          </div>

          {/* Coming soon */}
          <div className="text-center mt-12 md:mt-16">
            <GradientHeading variant="light" size="xl" weight="bold" className="text-white tracking-tight">
              More to come stay tuned!
            </GradientHeading>
          </div>

          {/* Contact Us */}
          <div id="contact-us" className="mt-20">
            <div className="text-center mb-8">
              <GradientHeading variant="light" size="lg" weight="bold" className="text-white">
                Contact Us
              </GradientHeading>
              <p className="text-neutral-300">We’d love to hear from you. Send us your details and message.</p>
            </div>

            <form className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-1">
                <label htmlFor="cu-name" className="block text-sm text-neutral-300 mb-2">Name</label>
                <input
                  id="cu-name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your full name"
                  className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div className="col-span-1">
                <label htmlFor="cu-mobile" className="block text-sm text-neutral-300 mb-2">Mobile No.</label>
                <input
                  id="cu-mobile"
                  name="mobile"
                  type="tel"
                  inputMode="tel"
                  pattern="[0-9\-\+\s]{7,15}"
                  required
                  placeholder="e.g. 9582795XXX"
                  className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div className="col-span-1">
                <label htmlFor="cu-email" className="block text-sm text-neutral-300 mb-2">Email</label>
                <input
                  id="cu-email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div className="col-span-1">
                <label htmlFor="cu-location" className="block text-sm text-neutral-300 mb-2">Location</label>
                <input
                  id="cu-location"
                  name="location"
                  type="text"
                  placeholder="City, Country"
                  className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="cu-message" className="block text-sm text-neutral-300 mb-2">Message</label>
                <textarea
                  id="cu-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Write your message here..."
                  className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                />
              </div>
              <div className="md:col-span-2 flex justify-center">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-lg bg-white text-black px-6 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

          {/* Separator above Footer */}
          <div className="mt-10 h-px bg-white/15" />
        </div>
      </div>

      <Footer noTopMargin />
    </>
  );
};

export default HomePage;
