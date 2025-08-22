import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import { BACKEND_URL } from "../../lib/env";
import { useNavigate, useLocation, Link } from "react-router-dom";

export default function AuthButtons({ onDark = false }: { onDark?: boolean }) {
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (mounted) setIsLoggedIn(!!data.session);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });
    init();
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const onLogout = async () => {
    try {
      setLoading(true);
      // Call backend logout (server)
      await fetch(`${BACKEND_URL}/api/auth/logout`, { method: "POST" });
    } catch {}
    try {
      // Ensure client session is cleared
      await supabase.auth.signOut();
    } catch {}
    setIsLoggedIn(false);
    setLoading(false);
    // Stay on current page or go home if on auth pages
    const isAuthPage = ["/login", "/signup"].includes(location.pathname);
    navigate(isAuthPage ? "/" : location.pathname, { replace: true });
  };

  if (loading) {
    return (
      <div className={
        "border border-white/20 rounded-xl px-2.5 py-1.5 shadow-lg text-xs hidden sm:block " +
        (onDark ? "text-white/70" : "text-black/70")
      }>
        …
      </div>
    );
  }

  if (!isLoggedIn) {
    return (
      <div className="flex items-center gap-2 mr-1">
        <Link
          to={`/login?next=${encodeURIComponent(location.pathname)}`}
          className="relative border border-white/20 rounded-xl px-2.5 py-1.5 shadow-lg hidden sm:inline-block"
        >
          <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md" />
          <span className={"relative z-10 text-sm font-medium " + (onDark ? "text-white" : "text-black")}>Login</span>
        </Link>
        <Link
          to={`/signup?next=${encodeURIComponent(location.pathname)}`}
          className="relative border border-white/20 rounded-xl px-2.5 py-1.5 shadow-lg"
        >
          <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md" />
          <span className={"relative z-10 text-sm font-medium " + (onDark ? "text-white" : "text-black")}>Sign up</span>
        </Link>
      </div>
    );
  }

  return (
    <button
      onClick={onLogout}
      className="relative border border-white/20 rounded-xl px-2.5 py-1.5 shadow-lg"
    >
      <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md" />
      <span className="relative z-10 text-sm font-medium text-white">Logout</span>
    </button>
  );
}
