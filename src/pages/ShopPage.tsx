import { useState } from "react";
import FixedBrandLogo from "../components/ui/FixedBrandLogo";
import TopBar from "../components/ui/TopBar";
import Footer from "../components/ui/Footer";
import { GradientHeading } from "../components/ui/gradient-heading";
import { useCart } from "../components/cart/CartContext";
import { useNavigate } from "react-router-dom";

// Public fallback images (copied from Next project's public/)
const fallbackImages = [
  "/whatsapp-image-2025-04-22-at-10.35.40-am-d951ZRE8RkuOaLXG (1).jpg",
  "/whatsapp-image-2025-04-22-at-10.35.41-am-mP4ObXPoGbtDvERv (1) (1).jpg",
  "/image-removebg-preview (2) (1).png",
];

const sizes = ["6", "7", "8", "9", "10", "11"];
const colors = [
  { name: "White/Teal", swatch: "#7cd5c5" },
  { name: "White/Blue", swatch: "#cfe5ff" },
];

export default function ShopPage() {
  const [images, setImages] = useState<string[]>(fallbackImages);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState(colors[0].name);
  const { addItem } = useCart();
  const navigate = useNavigate();

  const price = 3499;
  const productName = "Volt V12 Performance Trainer";

  const onImgError = (idx: number) => {
    setImages(prev => prev.filter((_, i) => i !== idx));
    setActiveIdx(0);
  };

  const onAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before proceeding.");
      return;
    }
    const image = images[activeIdx] ?? null;
    addItem({
      id: "volt-v12",
      name: productName,
      price,
      size: selectedSize,
      color: selectedColor,
      image,
      qty: 1,
    });
  };

  const onBuyNow = () => {
    if (!selectedSize) {
      alert("Please select a size before proceeding.");
      return;
    }
    const image = images[activeIdx] ?? null;
    addItem({
      id: "volt-v12",
      name: productName,
      price,
      size: selectedSize,
      color: selectedColor,
      image,
      qty: 1,
    });
    navigate("/checkout");
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <FixedBrandLogo />
      <TopBar onDark />
      <div className="h-20" />

      <section className="max-w-7xl mx-auto px-6 md:px-8 py-10">
        <div className="mb-8">
          <GradientHeading variant="light" size="xl" weight="bold" className="text-white">
            Shop
          </GradientHeading>
          <p className="text-neutral-300 mt-2">Find the perfect fit engineered for athletes.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="aspect-square w-full bg-white/5 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
              {images.length > 0 ? (
                <img
                  src={images[activeIdx]}
                  alt={`Product image ${activeIdx + 1}`}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="text-neutral-400 p-8 text-center">Add images to public/ to populate the gallery.</div>
              )}
            </div>
            {images.length > 0 && (
              <div className="mt-4 grid grid-cols-4 sm:grid-cols-6 gap-3">
                {images.map((src, idx) => (
                  <img
                    key={src + idx}
                    src={src}
                    alt={`Thumbnail ${idx + 1}`}
                    onClick={() => setActiveIdx(idx)}
                    onError={() => onImgError(idx)}
                    className={`h-20 w-full object-cover rounded-xl border ${
                      idx === activeIdx ? "border-white" : "border-white/15 hover:border-white/40"
                    } cursor-pointer bg-white/5`}
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-semibold">{productName}</h1>
            <div className="mt-2 text-neutral-300">MRP</div>
            <div className="text-3xl font-extrabold">₹ {price.toLocaleString("en-IN")}</div>

            <div className="mt-6">
              <h3 className="text-sm text-neutral-300 mb-2">Select Size (UK)</h3>
              <div className="grid grid-cols-6 gap-2 max-w-md">
                {sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-lg px-3 py-2 text-sm border transition-colors ${
                      selectedSize === s
                        ? "bg-white text-black border-white"
                        : "bg-white/5 text-white border-white/15 hover:border-white/40"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm text-neutral-300 mb-2">Select Color</h3>
              <div className="flex gap-3">
                {colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    title={c.name}
                    className={`h-8 w-8 rounded-full border-2 transition-all ${
                      selectedColor === c.name ? "border-white scale-105" : "border-white/20 hover:border-white/50"
                    }`}
                    style={{ backgroundColor: c.swatch }}
                  />
                ))}
              </div>
              <div className="mt-2 text-sm text-neutral-400">Color: {selectedColor}</div>
            </div>

            <div className="mt-8 flex gap-4">
              <button
                type="button"
                onClick={onAddToCart}
                disabled={!selectedSize}
                className="inline-flex items-center justify-center rounded-lg bg-white text-black px-5 py-3 text-sm font-semibold hover:bg-gray-200 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Add to cart
              </button>
              <button
                type="button"
                onClick={onBuyNow}
                disabled={!selectedSize}
                className="inline-flex items-center justify-center rounded-lg bg-white/10 text-white px-5 py-3 text-sm font-semibold hover:bg-white/20 border border-white/15 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16">
          <GradientHeading variant="light" size="md" weight="bold" className="text-white mb-3">
            Our Products are also available at
          </GradientHeading>
          <p className="text-neutral-300 mb-2">Key Sports Shops in 10+ Cities</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-neutral-200 max-w-3xl">
            <span>Delhi NCR</span>
            <span>Chandigarh</span>
            <span>Bengaluru</span>
            <span>Meerut</span>
            <span>Indore</span>
            <span>Kochi</span>
            <span>Ahmedabad</span>
            <span>Bhilwara</span>
            <span>Kanpur</span>
            <span>Lucknow</span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
