import { Home as HomeIcon, ShoppingBag, PhoneCall, Info, ShoppingCart } from "lucide-react";
import type { ComponentType } from 'react';
import { useCart } from "../cart/CartContext";
import { Link } from "react-router-dom";
import AuthButtons from "../auth/AuthButtons";

type NavItem = {
  name: string;
  url: string;
  icon: ComponentType<{ size?: number; className?: string }>;
};

const defaultItems: NavItem[] = [
  { name: "Home", url: "/", icon: HomeIcon },
  { name: "Shop Now", url: "/shop", icon: ShoppingBag },
  { name: "Contact Us", url: "/contact", icon: PhoneCall },
  { name: "About", url: "/about", icon: Info },
];

export default function TopBar({ onDark = false, items = defaultItems }: { onDark?: boolean; items?: NavItem[] }) {
  const { toggleCart } = useCart();
  return (
    <div className="fixed top-0 inset-x-0 z-[100]">
      <div className="flex items-center justify-center py-3 md:py-4 px-2">
        {/* Centered Nav */}
        <nav className="relative border border-white/20 rounded-xl px-2 sm:px-4 py-1.5 sm:py-2 shadow-lg max-w-[calc(100vw-112px)]">
          {/* Glass overlay */}
          <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md" />
          {/* Content */}
          <div className="relative z-10 flex items-center justify-center space-x-2 sm:space-x-4 overflow-x-auto no-scrollbar whitespace-nowrap">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.url}
                  className="flex items-center space-x-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg transition-colors"
                >
                  <Icon size={18} className={onDark ? "text-white/90" : "text-black/90"} />
                  <span className={(onDark ? "text-white" : "text-black") + " font-medium hidden sm:inline"}>{item.name}</span>
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Right Auth + Cart */}
        <div className="absolute right-3 sm:right-4 flex items-center gap-2">
          <AuthButtons onDark={onDark} />
          <button
            onClick={toggleCart}
            aria-label="Open cart"
            className="relative border border-white/20 rounded-xl px-2.5 sm:px-3 py-1.5 sm:py-2 shadow-lg"
          >
            <div className="pointer-events-none absolute inset-0 rounded-xl bg-black/30 backdrop-blur-md" />
            <div className="relative z-10 flex items-center gap-2">
              <ShoppingCart size={18} className={onDark ? "text-white/90" : "text-black/90"} />
              <span className={(onDark ? "text-white" : "text-black") + " font-medium hidden sm:inline"}>Cart</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
