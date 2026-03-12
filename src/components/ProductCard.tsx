"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/data";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const [hovered, setHovered] = useState(false);
    const [imgIndex, setImgIndex] = useState(0);
    const [added, setAdded] = useState(false);

    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : null;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        setAdded(true);
        setTimeout(() => setAdded(false), 1800);
    };

    return (
        <Link href={`/products/${product.id}`} className="block group">
            <div
                className="relative overflow-hidden bg-white card-hover"
                onMouseEnter={() => { setHovered(true); if (product.images[1]) setImgIndex(1); }}
                onMouseLeave={() => { setHovered(false); setImgIndex(0); }}
            >
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                        src={product.images[imgIndex]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1">
                        {product.isNew && (
                            <span
                                className="text-white px-2 py-0.5"
                                style={{ backgroundColor: "#8B1A1A", fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}
                            >
                                New
                            </span>
                        )}
                        {product.isBestseller && (
                            <span
                                className="text-white px-2 py-0.5"
                                style={{ backgroundColor: "#C9A84C", fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}
                            >
                                Bestseller
                            </span>
                        )}
                        {discount && (
                            <span
                                className="text-white px-2 py-0.5"
                                style={{ backgroundColor: "#2C5F2E", fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 700 }}
                            >
                                -{discount}%
                            </span>
                        )}
                    </div>

                    {/* Wishlist */}
                    <button
                        id={`wishlist-${product.id}`}
                        className="absolute top-3 right-3 w-8 h-8 bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[#8B1A1A] hover:bg-[#8B1A1A] hover:text-white"
                        onClick={(e) => e.preventDefault()}
                        aria-label="Wishlist"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </button>

                    {/* Quick Add */}
                    <div
                        className="absolute bottom-0 left-0 right-0 transition-all duration-300"
                        style={{ transform: hovered ? "translateY(0)" : "translateY(100%)" }}
                    >
                        <button
                            id={`add-to-cart-${product.id}`}
                            onClick={handleAddToCart}
                            className="w-full py-3 text-white font-semibold transition-all"
                            style={{
                                backgroundColor: added ? "#2C5F2E" : "#8B1A1A",
                                fontFamily: "'Lato', sans-serif",
                                fontSize: "0.78rem",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                            }}
                        >
                            {added ? "✓ Added to Cart" : "Quick Add"}
                        </button>
                    </div>
                </div>

                {/* Info */}
                <div className="p-4">
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", letterSpacing: "0.12em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "4px" }}>
                        {product.subcategory}
                    </p>
                    <h3
                        className="group-hover:text-[#8B1A1A] transition-colors"
                        style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.05rem", fontWeight: 600, color: "#1A1A1A", marginBottom: "6px", lineHeight: 1.3 }}
                    >
                        {product.name}
                    </h3>

                    {/* Stars */}
                    <div className="flex items-center gap-1 mb-3">
                        {[1, 2, 3, 4, 5].map((s) => (
                            <svg
                                key={s}
                                className="w-3 h-3"
                                fill={s <= Math.floor(product.rating) ? "#C9A84C" : "#E0D0B0"}
                                viewBox="0 0 20 20"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                        <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", color: "#706050", marginLeft: "2px" }}>({product.reviews})</span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-2">
                        <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#8B1A1A" }}>
                            ₹{product.price.toLocaleString("en-IN")}
                        </span>
                        {product.originalPrice && (
                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#A09080", textDecoration: "line-through" }}>
                                ₹{product.originalPrice.toLocaleString("en-IN")}
                            </span>
                        )}
                    </div>

                    {/* Color swatches */}
                    <div className="flex gap-1.5 mt-2">
                        {product.colors.slice(0, 4).map((color, i) => (
                            <div
                                key={i}
                                className="w-4 h-4 rounded-full border border-[#E0D0B0] cursor-pointer hover:scale-125 transition-transform"
                                style={{ backgroundColor: color }}
                                title={color}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </Link>
    );
}
