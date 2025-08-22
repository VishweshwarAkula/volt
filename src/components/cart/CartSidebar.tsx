import { X, ShoppingCart, Trash2 } from "lucide-react";
import { useCart } from "./CartContext";
import { Link } from "react-router-dom";

export default function CartSidebar() {
  const { items, total, isOpen, closeCart, removeItem, clear } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[98] transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        } bg-black/50`}
        onClick={closeCart}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md z-[99] transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-full border-l border-white/15 p-4 relative">
          {/* Glassmorphic panel */}
          <div className="pointer-events-none absolute inset-0 rounded-none bg-black/30 backdrop-blur-md" />
          <div className="relative z-10 h-full flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <ShoppingCart size={20} className="text-white/90" />
                <h3 className="text-white font-semibold">Your Cart</h3>
              </div>
              <button
                aria-label="Close cart"
                onClick={closeCart}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-auto space-y-3 pr-2">
              {items.length === 0 && (
                <div className="text-neutral-300">Your cart is empty.</div>
              )}
              {items.map((it) => (
                <div key={`${it.id}|${it.size}|${it.color}`} className="flex gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                  {it.image ? (
                    <img src={it.image} alt={it.name} className="h-16 w-16 object-cover rounded-md bg-white/10" />
                  ) : (
                    <div className="h-16 w-16 rounded-md bg-white/10" />
                  )}
                  <div className="flex-1">
                    <div className="text-white font-medium leading-tight">{it.name}</div>
                    <div className="text-neutral-300 text-sm">
                      {it.size ? `Size ${it.size}` : ""} {it.color ? `• ${it.color}` : ""}
                    </div>
                    <div className="text-white mt-1">₹ {(it.price * it.qty).toLocaleString("en-IN")}</div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <span className="text-neutral-300 text-sm">x{it.qty}</span>
                    <button
                      aria-label="Remove item"
                      onClick={() => removeItem(it.id, it.size ?? null, it.color ?? null)}
                      className="p-2 rounded-md bg-white/10 hover:bg-white/20 border border-white/15 text-white"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 pt-4 mt-4">
              <div className="flex items-center justify-between text-white mb-4">
                <span className="font-semibold">Total</span>
                <span className="text-lg font-extrabold">₹ {total.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={clear}
                  className="flex-1 inline-flex items-center justify-center rounded-lg bg-white/10 text-white px-4 py-3 text-sm font-semibold hover:bg-white/20 border border-white/15"
                >
                  Clear
                </button>
                <Link
                  to="/checkout"
                  onClick={closeCart}
                  className="flex-1 inline-flex items-center justify-center rounded-lg bg-white text-black px-4 py-3 text-sm font-semibold hover:bg-gray-200"
                >
                  Checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
