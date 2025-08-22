import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Footer({ noTopMargin = false }: { noTopMargin?: boolean }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder submit. Integrate with your backend or email service.
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer className={`w-full bg-black text-neutral-200 ${noTopMargin ? '' : 'mt-20'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12">
        {/* Top Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand / Intro */}
          <div>
            <img
              src="/volt_logo (1).jpg"
              alt="Volt logo"
              className="h-16 md:h-20 w-auto select-none rounded-lg"
            />
            <p className="text-neutral-400 mt-3 text-sm">
              Athlete-driven gear engineered for performance, comfort, and confidence.
            </p>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-2">
            <h4 className={`text-white text-lg font-semibold`}>Subscribe to our newsletter</h4>
            <p className="text-neutral-400 text-sm mt-1">Be the first to know about new drops and exclusive offers.</p>
            <form onSubmit={onSubmit} className="mt-4 flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full sm:flex-1 rounded-lg bg-neutral-900 border border-white/10 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-white/20 placeholder:text-neutral-500"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-lg bg-white text-black px-5 py-3 text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Subscribe
              </button>
            </form>
            {submitted && (
              <p className="text-emerald-400 text-sm mt-2">Thanks for subscribing! Please check your inbox.</p>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px bg-white/10" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Quick Links */}
          <div>
            <h5 className={`text-white font-semibold mb-3`}>Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/privacy-policy" className="text-neutral-300 hover:text-white transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link to="/returns-refunds" className="text-neutral-300 hover:text-white transition-colors">Returns & Refunds Policy</Link>
              </li>
            </ul>
          </div>

          {/* Copyright */}
          <p className="text-neutral-500 text-xs">© {new Date().getFullYear()} Volt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
