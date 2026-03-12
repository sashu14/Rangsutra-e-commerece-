import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import { collections, products } from "@/lib/data";

export default function HomePage() {
  const newArrivals = products.slice(0, 6);

  return (
    <>
      {/* ─── HERO ─────────────────────────────────────────────── */}
      <section className="relative h-[90vh] min-h-[580px] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1600&q=85"
          alt="Rang Mahal – Royal Ethnic Wear"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(26,10,10,0.82) 0%, rgba(26,10,10,0.45) 60%, rgba(26,10,10,0.1) 100%)" }} />

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-6 sm:px-10">
            <div className="max-w-xl animate-fade-in-up">
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.35em",
                  color: "#C9A84C",
                  textTransform: "uppercase",
                  marginBottom: "1rem",
                }}
              >
                New Collection 2026
              </p>
              <h1
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "clamp(2.8rem, 7vw, 5rem)",
                  fontWeight: 700,
                  color: "#FAF6F0",
                  lineHeight: 1.1,
                  marginBottom: "1.25rem",
                }}
              >
                The Art of<br />
                <span style={{ color: "#C9A84C", fontStyle: "italic" }}>Indian Elegance</span>
              </h1>
              <p
                style={{
                  fontFamily: "'Lato', sans-serif",
                  fontSize: "1rem",
                  color: "#D0C0A8",
                  lineHeight: 1.8,
                  marginBottom: "2.5rem",
                  maxWidth: "420px",
                }}
              >
                Discover handcrafted kurtas, sherwanis & ethnic ensembles that celebrate the grandeur of Indian craftsmanship.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link id="hero-shop-now" href="/products" className="btn-gold">
                  Shop Now
                </Link>
                <Link href="/products?category=Wedding" className="btn-secondary">
                  Wedding Collection
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
          <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "#FAF6F0", textTransform: "uppercase" }}>Scroll</span>
          <div className="w-px h-8 bg-[#FAF6F0] animate-pulse" />
        </div>
      </section>

      {/* ─── TRUST STRIP ─────────────────────────────────────── */}
      <section style={{ backgroundColor: "#8B1A1A" }} className="py-5 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {[
            { icon: "🚚", text: "Free Shipping over ₹1999" },
            { icon: "✦", text: "Authentic Handcrafted" },
            { icon: "↩", text: "Easy 30-Day Returns" },
            { icon: "🔒", text: "Secure Payments" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center justify-center gap-2">
              <span style={{ fontSize: "1rem" }}>{icon}</span>
              <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.06em", color: "#FAD890", textTransform: "uppercase" }}>{text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── FEATURED COLLECTIONS ───────────────────────────── */}
      <section className="py-20 px-4 bg-cream">
        <div className="max-w-7xl mx-auto">
          {/* Section heading */}
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Explore Our World
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#1A1A1A", marginBottom: "1rem" }}>
              Featured Collections
            </h2>
            <div className="section-divider" />
          </div>

          {/* 8-category grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {collections.map((col, i) => (
              <Link
                key={col.id}
                id={`collection-${col.slug}`}
                href={`/products?slug=${col.slug}`}
                className="group relative overflow-hidden card-hover"
                style={{ aspectRatio: i === 0 ? "1/1.4" : i === 3 ? "1/1.4" : "1/1.2" }}
              >
                <Image
                  src={col.image}
                  alt={col.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-108"
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
                {/* Overlay */}
                <div className="absolute inset-0 gradient-dark-overlay" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-6 px-3 text-center">
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 700, color: "#FAF6F0", marginBottom: "4px" }}>
                    {col.name}
                  </h3>
                  <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.12em", color: "#C9A84C", textTransform: "uppercase" }}>
                    {col.itemCount} Styles
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEW ARRIVALS ────────────────────────────────────── */}
      <section className="py-20 px-4" style={{ backgroundColor: "#FAF6F0" }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.5rem" }}>
              Just In
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#1A1A1A", marginBottom: "1rem" }}>
              New Arrivals
            </h2>
            <div className="section-divider" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-5 md:gap-7">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/products" className="btn-primary">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ─── PROMO BANNER ───────────────────────────────────── */}
      <section className="relative py-24 px-6 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=1600&q=80"
          alt="Festival Collection Banner"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "rgba(26,10,10,0.7)" }} />
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "1rem" }}>
            Limited Time
          </p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700, color: "#FAF6F0", marginBottom: "1rem", lineHeight: 1.15 }}>
            Festival Season Sale
          </h2>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", color: "#D0C0A8", fontStyle: "italic", marginBottom: "1rem" }}>
            Up to 40% off on selected Festival & Wedding collections
          </p>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "2.5rem" }}>
            <div style={{ height: "1px", width: "60px", backgroundColor: "#C9A84C" }} />
            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1.4rem", fontWeight: 700, color: "#C9A84C", letterSpacing: "0.05em" }}>
              Use Code: UTSAV40
            </span>
            <div style={{ height: "1px", width: "60px", backgroundColor: "#C9A84C" }} />
          </div>
          <Link href="/products?sale=true" className="btn-gold">
            Shop the Sale
          </Link>
        </div>
      </section>

      {/* ─── BRAND VALUES ───────────────────────────────────── */}
      <section className="py-20 px-6" style={{ backgroundColor: "#FAF6F0" }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700, color: "#1A1A1A", marginBottom: "1rem" }}>
              The Rang Mahal Promise
            </h2>
            <div className="section-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            {[
              { title: "Authentic Craftsmanship", desc: "Every piece is handcrafted by skilled artisans carrying forward centuries of Indian weaving and embroidery traditions.", icon: "🧵" },
              { title: "Premium Fabrics", desc: "We source only the finest silk, cotton, and linen from heritage textile hubs across Varanasi, Jaipur & Lucknow.", icon: "✦" },
              { title: "Wear India's Heritage", desc: "Each kurta tells the story of a region — from Banarasi silk to Kashmiri embroidery and Rajasthani block prints.", icon: "🇮🇳" },
            ].map(({ title, desc, icon }) => (
              <div key={title} className="flex flex-col items-center px-4">
                <div
                  className="w-16 h-16 flex items-center justify-center mb-6 text-2xl"
                  style={{ border: "1.5px solid #C9A84C" }}
                >
                  {icon}
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.35rem", fontWeight: 700, color: "#8B1A1A", marginBottom: "0.75rem" }}>
                  {title}
                </h3>
                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.875rem", color: "#706050", lineHeight: 1.8 }}>
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
