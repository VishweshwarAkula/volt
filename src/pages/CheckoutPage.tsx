import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";
import { GradientHeading } from "../components/ui/gradient-heading";
import { useCart } from "../components/cart/CartContext";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../lib/supabase";
import { BACKEND_URL } from "../lib/env";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, total } = useCart();
  const [isAuthed, setIsAuthed] = useState<boolean>(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    payment: "COD",
  });

  const paymentOptions: Array<{ key: "COD" | "UPI" | "Card"; label: string; hint: string; icon: string }> = [
    { key: "COD", label: "Cash on Delivery", hint: "Pay in cash upon delivery", icon: "💵" },
    { key: "UPI", label: "UPI", hint: "Pay using any UPI app", icon: "📱" },
    { key: "Card", label: "Card", hint: "Credit/Debit cards", icon: "💳" },
  ];

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onPlaceOrder = async () => {
    if (!isAuthed) {
      alert("Please login to place an order.");
      navigate("/login");
      return;
    }
    if (!form.fullName || !form.phone || !form.address || !form.city || !form.state || !form.pincode) {
      alert("Please fill all required fields");
      return;
    }
    if (items.length === 0) {
      alert("Your cart is empty");
      return;
    }
    // Create order via backend
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData.session?.access_token;
      if (!token) {
        alert("Session expired. Please log in again.");
        navigate("/login");
        return;
      }
      const res = await fetch(`${BACKEND_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: form.fullName,
          email: form.email || null,
          phone: form.phone,
          address: form.address,
          city: form.city,
          state: form.state,
          pincode: form.pincode,
          payment: form.payment,
          items: items.map((it) => ({
            id: it.id,
            name: it.name,
            price: it.price,
            size: it.size ?? null,
            color: it.color ?? null,
            image: it.image ?? null,
            qty: it.qty,
          })),
          subtotal: total,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to place order");
      alert(`Order placed! Order ID: ${data.id}`);
      // Optionally navigate to a confirmation page
      // navigate(`/orders/${data.id}`);
    } catch (e: any) {
      alert(e?.message || "Failed to place order");
    }
  };

  // Guard: redirect if cart empty, and require authentication
  useEffect(() => {
    if (items.length === 0) {
      navigate("/shop", { replace: true });
      return;
    }
    (async () => {
      const { data } = await supabase.auth.getUser();
      const authed = !!data.user;
      setIsAuthed(authed);
      if (!authed) {
        // Redirect to login with return path
        const returnTo = encodeURIComponent(location.pathname);
        navigate(`/login?next=${returnTo}`, { replace: true });
      }
    })();
  }, [items.length, navigate, location.pathname]);

  return (
    <main className="min-h-screen bg-black text-white">
      <FixedBrandLogo />
      <TopBar onDark />
      <div className="h-20" />

      <section className="max-w-7xl mx-auto px-6 md:px-8 py-10">
        <GradientHeading variant="light" size="xl" weight="bold" className="text-white mb-6">
          Checkout
        </GradientHeading>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Shipping / Contact */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-lg font-semibold mb-4">Contact details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-300 mb-2">Full Name</label>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={onChange}
                    className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="e.g. Alex Sharma"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300 mb-2">Phone</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={onChange}
                    className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="e.g. 98XXXXXXXX"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300 mb-2">Email (optional)</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={onChange}
                    className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="you@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-300 mb-2">Pincode</label>
                  <input
                    name="pincode"
                    value={form.pincode}
                    onChange={onChange}
                    className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="e.g. 560001"
                  />
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-lg font-semibold mb-4">Shipping address</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-neutral-300 mb-2">Address</label>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={onChange}
                    className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="Street, house/apartment"
                    rows={3}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-neutral-300 mb-2">City</label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={onChange}
                      className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="e.g. Bengaluru"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-neutral-300 mb-2">State</label>
                    <input
                      name="state"
                      value={form.state}
                      onChange={onChange}
                      className="w-full rounded-lg bg-white/5 border border-white/15 px-4 py-3 text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/30"
                      placeholder="e.g. Karnataka"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="text-lg font-semibold mb-4">Payment</h3>
              <div role="radiogroup" aria-label="Payment method" className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {paymentOptions.map((opt) => {
                  const active = form.payment === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setForm((f) => ({ ...f, payment: opt.key }))}
                      className={`text-left rounded-xl border px-4 py-3 transition-colors h-full ${
                        active
                          ? "bg-white text-black border-white"
                          : "bg-white/5 text-white border-white/15 hover:border-white/40"
                      }`}
                    >
                      <div className="flex items-center gap-2 font-medium">
                        <span className="text-lg" aria-hidden>{opt.icon}</span>
                        {opt.label}
                      </div>
                      <div className={`text-xs mt-1 ${active ? "text-black/70" : "text-neutral-300"}`}>{opt.hint}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sticky top-28">
              <h3 className="text-lg font-semibold mb-4">Order summary</h3>
              <div className="space-y-3 max-h-72 overflow-auto pr-2">
                {items.length === 0 && (
                  <div className="text-neutral-300">Your cart is empty.</div>
                )}
                {items.map((it) => (
                  <div key={`${it.id}|${it.size}|${it.color}`} className="flex gap-3">
                    {it.image ? (
                      <img src={it.image} alt={it.name} className="h-16 w-16 object-cover rounded-md bg-white/10" />
                    ) : (
                      <div className="h-16 w-16 rounded-md bg-white/10" />)
                    }
                    <div className="flex-1">
                      <div className="text-white font-medium leading-tight">{it.name}</div>
                      <div className="text-neutral-300 text-sm">
                        {it.size ? `Size ${it.size}` : ""} {it.color ? `• ${it.color}` : ""}
                      </div>
                      <div className="text-white mt-1">₹ {(it.price * it.qty).toLocaleString("en-IN")} <span className="text-neutral-400 text-xs">(x{it.qty})</span></div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 border-t border-white/10 pt-4">
                <div className="flex items-center justify-between text-neutral-300 text-sm">
                  <span>Subtotal</span>
                  <span>₹ {total.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex items-center justify-between text-neutral-300 text-sm mt-1">
                  <span>Shipping</span>
                  <span>₹ 0</span>
                </div>
                <div className="flex items-center justify-between text-white font-bold text-lg mt-2">
                  <span>Total</span>
                  <span>₹ {total.toLocaleString("en-IN")}</span>
                </div>
                <button
                  onClick={onPlaceOrder}
                  disabled={!isAuthed}
                  className="w-full mt-4 inline-flex items-center justify-center rounded-lg bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-gray-200 disabled:opacity-60"
                >
                  {isAuthed ? "Place order" : "Login to place order"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
