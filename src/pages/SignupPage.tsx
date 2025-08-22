import { useState } from "react";
import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";
import { GradientHeading } from "../components/ui/gradient-heading";
import { BACKEND_URL } from "../lib/env";
import { supabase } from "../lib/supabase";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const next = searchParams.get("next");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfo(null);
    setLoading(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/auth/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name: fullName || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Signup failed");
      // Some setups require email verification; also set client session if returned
      if (data?.session?.access_token) {
        await supabase.auth.setSession({
          access_token: data.session.access_token,
          refresh_token: data.session.refresh_token,
        });
      }
      setInfo("Signup successful. Check your email if verification is required.");
      // Redirect to intended page or home
      navigate(next ? decodeURIComponent(next) : "/", { replace: true });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Signup failed";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo:
            typeof window !== "undefined"
              ? `${window.location.origin}${next ? decodeURIComponent(next) : "/"}`
              : undefined,
        },
      });
      if (error) throw error;
      if (data?.url) window.location.href = data.url;
    } catch (e: unknown) {
      const message = e instanceof Error ? e.message : "Google sign-in failed";
      setError(message);
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <FixedBrandLogo />
      <TopBar onDark />
      <div className="h-20" />

      <section className="max-w-md mx-auto px-6 md:px-8 py-10 w-full">
        <GradientHeading variant="light" size="xl" weight="bold" className="text-white mb-6">
          Sign up
        </GradientHeading>

        <form onSubmit={onSubmit} className="relative space-y-4 rounded-2xl border border-white/20 px-6 py-6 shadow-lg overflow-hidden">
          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-black/30 backdrop-blur-md" />
          <div className="relative z-10 space-y-4">
            {error && <div className="text-red-400 text-sm">{error}</div>}
            {info && <div className="text-green-400 text-sm">{info}</div>}
            <div>
              <label className="block text-sm text-neutral-300 mb-2">Full name (optional)</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-300 mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="block text-sm text-neutral-300 mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl bg-white/5 border border-white/20 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                placeholder="••••••••"
                required
                minLength={6}
              />
            </div>
            <button
              disabled={loading}
              className="group relative w-full border border-white/20 rounded-xl px-4 py-3 shadow-lg disabled:opacity-60 overflow-hidden transition-colors duration-200 hover:border-white/40 hover:bg-white"
            >
              <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md transition-colors duration-200 group-hover:bg-transparent" />
              <span className="relative z-10 text-sm font-medium text-white transition-colors duration-200 group-hover:text-black">
                {loading ? "Creating account..." : "Create account"}
              </span>
            </button>
          </div>
        </form>

        <div className="mt-4">
          <button
            onClick={onGoogle}
            disabled={loading}
            className="group relative w-full border border-white/20 rounded-xl px-4 py-3 shadow-lg disabled:opacity-60 overflow-hidden transition-colors duration-200 hover:border-white/40 hover:bg-white"
          >
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md transition-colors duration-200 group-hover:bg-transparent" />
            <span className="relative z-10 inline-flex items-center justify-center gap-2 text-sm font-medium text-white transition-colors duration-200 group-hover:text-black">
              {/* Google G logo (inline SVG) */}
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="18" height="18" aria-hidden>
                <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12   s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24   s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
                <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,16.108,18.961,14,24,14c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657   C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
                <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.196-5.238C29.211,35.091,26.715,36,24,36   c-5.202,0-9.619-3.317-11.283-7.946l-6.533,5.036C9.505,39.556,16.227,44,24,44z"/>
                <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.793,2.24-2.231,4.166-3.994,5.57   c0.001-0.001,0.002-0.001,0.003-0.002l6.196,5.238C36.872,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
              </svg>
              <span>Continue with Google</span>
            </span>
          </button>
        </div>

        <div className="text-sm text-neutral-300 mt-4">
          Already have an account? <Link to="/login" className="underline">Login</Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
