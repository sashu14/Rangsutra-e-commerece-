"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";

export default function ProductDetailPage() {
    const params = useParams();
    const productId = Number(params.id);
    const product = products.find((p) => p.id === productId) ?? products[0];

    const [selectedSize, setSelectedSize] = useState("");
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [mainImage, setMainImage] = useState(0);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const [tab, setTab] = useState<"description" | "details" | "reviews">("description");

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    const handleAddToCart = () => {
        if (!selectedSize) return;
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    return (
        <div style={{ backgroundColor: "#FAF6F0" }} className="min-h-screen">
            {/* Breadcrumb */}
            <div className="max-w-7xl mx-auto px-6 pt-6 pb-2">
                <nav className="flex items-center gap-2" style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#A08060" }}>
                    <Link href="/" className="hover:text-[#8B1A1A]">Home</Link>
                    <span>/</span>
                    <Link href="/products" className="hover:text-[#8B1A1A]">Products</Link>
                    <span>/</span>
                    <span style={{ color: "#8B1A1A" }}>{product.name}</span>
                </nav>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

                    {/* === IMAGE GALLERY === */}
                    <div className="flex gap-4">
                        {/* Thumbnails */}
                        <div className="hidden sm:flex flex-col gap-3 w-20">
                            {product.images.map((img, i) => (
                                <button
                                    key={i}
                                    id={`thumb-${i}`}
                                    onClick={() => setMainImage(i)}
                                    className="relative aspect-square w-full overflow-hidden"
                                    style={{ border: mainImage === i ? "2px solid #8B1A1A" : "2px solid transparent" }}
                                >
                                    <Image src={img} alt={`${product.name} ${i + 1}`} fill className="object-cover" sizes="80px" />
                                </button>
                            ))}
                        </div>
                        {/* Main image */}
                        <div className="relative flex-1 aspect-[3/4] overflow-hidden bg-white">
                            <Image
                                src={product.images[mainImage]}
                                alt={product.name}
                                fill
                                className="object-cover"
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                priority
                            />
                            {discount && (
                                <div
                                    className="absolute top-4 left-4 text-white px-3 py-1"
                                    style={{ backgroundColor: "#8B1A1A", fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.08em" }}
                                >
                                    -{discount}% OFF
                                </div>
                            )}
                        </div>
                    </div>

                    {/* === PRODUCT INFO === */}
                    <div>
                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                            {product.subcategory}
                        </p>
                        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.7rem, 3vw, 2.3rem)", fontWeight: 700, color: "#1A1A1A", marginBottom: "0.75rem", lineHeight: 1.2 }}>
                            {product.name}
                        </h1>

                        {/* Stars */}
                        <div className="flex items-center gap-2 mb-5">
                            <div className="flex gap-0.5">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <svg key={s} className="w-4 h-4" fill={s <= Math.floor(product.rating) ? "#C9A84C" : "#E0D0B0"} viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#706050" }}>
                                {product.rating} ({product.reviews} reviews)
                            </span>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline gap-3 mb-6 pb-6 border-b border-[#E8D8C0]">
                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1.8rem", fontWeight: 700, color: "#8B1A1A" }}>
                                ₹{product.price.toLocaleString("en-IN")}
                            </span>
                            {product.originalPrice && (
                                <>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1.1rem", color: "#A09080", textDecoration: "line-through" }}>
                                        ₹{product.originalPrice.toLocaleString("en-IN")}
                                    </span>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#2C5F2E", fontWeight: 700 }}>
                                        Save {discount}%
                                    </span>
                                </>
                            )}
                        </div>

                        {/* Color selector */}
                        <div className="mb-6">
                            <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "0.75rem" }}>
                                Color
                            </label>
                            <div className="flex gap-3">
                                {product.colors.map((c, i) => (
                                    <button
                                        key={i}
                                        id={`color-${i}`}
                                        onClick={() => setSelectedColor(c)}
                                        title={c}
                                        className="w-8 h-8 rounded-full transition-transform hover:scale-110"
                                        style={{
                                            backgroundColor: c,
                                            outline: selectedColor === c ? "2px solid #8B1A1A" : "2px solid transparent",
                                            outlineOffset: "3px",
                                            border: "1px solid #E0D0B0",
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Size selector */}
                        <div className="mb-6">
                            <div className="flex justify-between mb-3">
                                <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase" }}>
                                    Size {!selectedSize && <span style={{ color: "#C9A84C" }}>– Select a size</span>}
                                </label>
                                <button style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#8B1A1A", textDecoration: "underline" }}>
                                    Size Guide
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {product.sizes.map((s) => (
                                    <button
                                        key={s}
                                        id={`size-${s}`}
                                        onClick={() => setSelectedSize(s)}
                                        className="px-4 py-2 border transition-all"
                                        style={{
                                            fontFamily: "'Lato', sans-serif",
                                            fontSize: "0.8rem",
                                            fontWeight: 600,
                                            borderColor: selectedSize === s ? "#8B1A1A" : "#D4C4A8",
                                            backgroundColor: selectedSize === s ? "#8B1A1A" : "white",
                                            color: selectedSize === s ? "white" : "#706050",
                                        }}
                                    >
                                        {s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Quantity */}
                        <div className="flex items-center gap-4 mb-6">
                            <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase" }}>
                                Qty
                            </label>
                            <div className="flex items-center border border-[#D4C4A8]">
                                <button
                                    id="qty-decrease"
                                    onClick={() => setQty(Math.max(1, qty - 1))}
                                    className="w-10 h-10 flex items-center justify-center text-[#8B1A1A] hover:bg-[#FAF6F0] transition-colors"
                                    style={{ fontFamily: "'Lato', sans-serif", fontSize: "1.1rem" }}
                                >
                                    −
                                </button>
                                <span className="w-10 text-center" style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.9rem", color: "#1A1A1A" }}>
                                    {qty}
                                </span>
                                <button
                                    id="qty-increase"
                                    onClick={() => setQty(qty + 1)}
                                    className="w-10 h-10 flex items-center justify-center text-[#8B1A1A] hover:bg-[#FAF6F0] transition-colors"
                                    style={{ fontFamily: "'Lato', sans-serif", fontSize: "1.1rem" }}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* CTA buttons */}
                        <div className="flex flex-col sm:flex-row gap-3 mb-8">
                            <button
                                id="add-to-cart-main"
                                onClick={handleAddToCart}
                                disabled={!selectedSize}
                                className="flex-1 py-4 text-white font-semibold transition-all"
                                style={{
                                    backgroundColor: added ? "#2C5F2E" : selectedSize ? "#8B1A1A" : "#C4A88A",
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: "0.85rem",
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                    cursor: selectedSize ? "pointer" : "not-allowed",
                                }}
                            >
                                {added ? "✓ Added to Cart!" : "Add to Cart"}
                            </button>
                            <Link
                                href="/checkout"
                                className="flex-1 py-4 text-center font-semibold transition-all"
                                style={{
                                    border: "2px solid #8B1A1A",
                                    color: "#8B1A1A",
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: "0.85rem",
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                }}
                            >
                                Buy Now
                            </Link>
                        </div>

                        {/* Delivery badges */}
                        <div className="grid grid-cols-3 gap-2 mb-6 p-4 bg-white border border-[#E8D8C0]">
                            {[
                                { icon: "🚚", label: "Free Delivery", sub: "Over ₹1999" },
                                { icon: "↩", label: "Easy Return", sub: "30 days" },
                                { icon: "🔒", label: "Secure Pay", sub: "100% Safe" },
                            ].map(({ icon, label, sub }) => (
                                <div key={label} className="text-center">
                                    <div className="text-xl mb-1">{icon}</div>
                                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", fontWeight: 700, color: "#8B1A1A" }}>{label}</p>
                                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", color: "#A08060" }}>{sub}</p>
                                </div>
                            ))}
                        </div>

                        {/* Tabs */}
                        <div className="border-b border-[#E8D8C0] mb-5">
                            <div className="flex gap-6">
                                {(["description", "details", "reviews"] as const).map((t) => (
                                    <button
                                        key={t}
                                        id={`tab-${t}`}
                                        onClick={() => setTab(t)}
                                        className="pb-3 transition-all"
                                        style={{
                                            fontFamily: "'Lato', sans-serif",
                                            fontSize: "0.78rem",
                                            letterSpacing: "0.12em",
                                            textTransform: "uppercase",
                                            fontWeight: tab === t ? 700 : 400,
                                            color: tab === t ? "#8B1A1A" : "#A08060",
                                            borderBottom: tab === t ? "2px solid #8B1A1A" : "none",
                                        }}
                                    >
                                        {t}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {tab === "description" && (
                            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.875rem", color: "#706050", lineHeight: 1.8 }}>
                                {product.description}
                            </p>
                        )}
                        {tab === "details" && (
                            <div className="space-y-2">
                                {[
                                    ["Fabric", product.fabric],
                                    ["Care", product.care],
                                    ["Category", product.subcategory],
                                    ["Brand", "Rang Mahal"],
                                    ["Country", "Made in India"],
                                ].map(([k, v]) => (
                                    <div key={k} className="flex gap-4" style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }}>
                                        <span className="font-semibold text-[#8B1A1A] w-24">{k}:</span>
                                        <span style={{ color: "#706050" }}>{v}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                        {tab === "reviews" && (
                            <div className="space-y-4">
                                {[
                                    { name: "Priya S.", rating: 5, text: "Absolutely gorgeous! The fabric quality is top-notch and the fit is perfect." },
                                    { name: "Arjun M.", rating: 4, text: "Beautiful kurta, great for festive occasions. Delivery was prompt too." },
                                    { name: "Meena R.", rating: 5, text: "Exceeded expectations! The embroidery is delicate and very detailed." },
                                ].map((r) => (
                                    <div key={r.name} className="p-4 bg-white border border-[#E8D8C0]">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="flex gap-0.5">
                                                {[1, 2, 3, 4, 5].map((s) => (
                                                    <svg key={s} className="w-3 h-3" fill={s <= r.rating ? "#C9A84C" : "#E0D0B0"} viewBox="0 0 20 20">
                                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                                    </svg>
                                                ))}
                                            </div>
                                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", fontWeight: 700, color: "#8B1A1A" }}>{r.name}</span>
                                        </div>
                                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#706050", lineHeight: 1.7 }}>{r.text}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
