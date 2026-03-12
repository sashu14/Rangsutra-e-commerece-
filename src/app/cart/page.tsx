"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";

interface CartItem {
    product: (typeof products)[0];
    size: string;
    qty: number;
}

const initialCart: CartItem[] = [
    { product: products[0], size: "L", qty: 1 },
    { product: products[1], size: "M", qty: 2 },
];

export default function CartPage() {
    const [cart, setCart] = useState<CartItem[]>(initialCart);

    const updateQty = (idx: number, delta: number) => {
        setCart((prev) =>
            prev
                .map((item, i) => i === idx ? { ...item, qty: item.qty + delta } : item)
                .filter((item) => item.qty > 0)
        );
    };

    const removeItem = (idx: number) => setCart((p) => p.filter((_, i) => i !== idx));

    const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.qty, 0);
    const shipping = subtotal >= 1999 ? 0 : 99;
    const discount = Math.round(subtotal * 0.05);
    const total = subtotal + shipping - discount;

    return (
        <div style={{ backgroundColor: "#FAF6F0" }} className="min-h-screen">
            {/* Header */}
            <div className="py-12 px-6 text-center border-b border-[#E8D8C0]" style={{ backgroundColor: "#FFF9F2" }}>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700, color: "#1A1A1A" }}>
                    Your Shopping Cart
                </h1>
                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.875rem", color: "#A08060", marginTop: "0.5rem" }}>
                    {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
                </p>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
                {cart.length === 0 ? (
                    <div className="text-center py-24">
                        <div className="text-6xl mb-6">🛍️</div>
                        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: "#8B1A1A", marginBottom: "1rem" }}>
                            Your cart is empty
                        </h2>
                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.9rem", color: "#A08060", marginBottom: "2rem" }}>
                            Discover our beautiful collections and find something you love.
                        </p>
                        <Link href="/products" className="btn-primary">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                        {/* Cart items */}
                        <div className="lg:col-span-2 space-y-4">
                            {cart.map((item, idx) => (
                                <div key={idx} className="bg-white p-5 flex gap-5 border border-[#E8D8C0]">
                                    {/* Image */}
                                    <div className="relative w-24 h-32 flex-shrink-0 overflow-hidden">
                                        <Image
                                            src={item.product.images[0]}
                                            alt={item.product.name}
                                            fill
                                            className="object-cover"
                                            sizes="96px"
                                        />
                                    </div>
                                    {/* Details */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between">
                                            <div>
                                                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.68rem", letterSpacing: "0.12em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "2px" }}>
                                                    {item.product.subcategory}
                                                </p>
                                                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", fontWeight: 700, color: "#1A1A1A", marginBottom: "4px" }}>
                                                    {item.product.name}
                                                </h3>
                                                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#A08060" }}>
                                                    Size: <strong>{item.size}</strong>
                                                </p>
                                            </div>
                                            <button
                                                id={`remove-item-${idx}`}
                                                onClick={() => removeItem(idx)}
                                                className="text-[#A08060] hover:text-[#8B1A1A] transition-colors"
                                                aria-label="Remove"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between mt-4">
                                            {/* Qty controls */}
                                            <div className="flex items-center border border-[#D4C4A8]">
                                                <button
                                                    id={`cart-qty-dec-${idx}`}
                                                    onClick={() => updateQty(idx, -1)}
                                                    className="w-8 h-8 flex items-center justify-center text-[#8B1A1A] hover:bg-[#FAF6F0]"
                                                    style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem" }}
                                                >
                                                    −
                                                </button>
                                                <span className="w-8 text-center" style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }}>
                                                    {item.qty}
                                                </span>
                                                <button
                                                    id={`cart-qty-inc-${idx}`}
                                                    onClick={() => updateQty(idx, 1)}
                                                    className="w-8 h-8 flex items-center justify-center text-[#8B1A1A] hover:bg-[#FAF6F0]"
                                                    style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem" }}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            {/* Price */}
                                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#8B1A1A" }}>
                                                ₹{(item.product.price * item.qty).toLocaleString("en-IN")}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Promo code */}
                            <div className="bg-white p-5 border border-[#E8D8C0]">
                                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", letterSpacing: "0.12em", color: "#706050", textTransform: "uppercase", marginBottom: "1rem" }}>
                                    Have a Coupon?
                                </p>
                                <form onSubmit={(e) => e.preventDefault()} className="flex gap-0">
                                    <input
                                        id="coupon-input"
                                        type="text"
                                        placeholder="Enter code (e.g. UTSAV40)"
                                        className="flex-1 px-4 py-3 border border-[#D4C4A8] focus:outline-none focus:border-[#8B1A1A]"
                                        style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }}
                                    />
                                    <button
                                        type="submit"
                                        id="apply-coupon"
                                        className="px-5 py-3 text-white"
                                        style={{ backgroundColor: "#8B1A1A", fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
                                    >
                                        Apply
                                    </button>
                                </form>
                            </div>

                            <Link href="/products" style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#8B1A1A", display: "inline-flex", alignItems: "center", gap: "6px", textDecoration: "underline" }}>
                                ← Continue Shopping
                            </Link>
                        </div>

                        {/* Order summary */}
                        <div className="lg:col-span-1">
                            <div className="bg-white border border-[#E8D8C0] p-6 sticky top-28">
                                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 700, color: "#1A1A1A", marginBottom: "1.5rem", paddingBottom: "1rem", borderBottom: "1px solid #E8D8C0" }}>
                                    Order Summary
                                </h2>
                                <div className="space-y-3 mb-5">
                                    {[
                                        { label: "Subtotal", value: `₹${subtotal.toLocaleString("en-IN")}` },
                                        { label: "Shipping", value: shipping === 0 ? "FREE" : `₹${shipping}` },
                                        { label: "Discount (5%)", value: `-₹${discount.toLocaleString("en-IN")}` },
                                    ].map(({ label, value }) => (
                                        <div key={label} className="flex justify-between">
                                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.875rem", color: "#706050" }}>{label}</span>
                                            <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.875rem", color: value.startsWith("-") ? "#2C5F2E" : "#1A1A1A", fontWeight: value === "FREE" ? 700 : 400 }}>{value}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex justify-between py-4 border-t border-b border-[#E8D8C0] mb-6">
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#1A1A1A" }}>Total</span>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1.1rem", fontWeight: 700, color: "#8B1A1A" }}>
                                        ₹{total.toLocaleString("en-IN")}
                                    </span>
                                </div>
                                <Link id="proceed-to-checkout" href="/checkout" className="btn-primary block text-center">
                                    Proceed to Checkout
                                </Link>
                                <div className="mt-4 flex items-center justify-center gap-2 text-[#A08060]">
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem" }}>Secure 256-bit SSL Encryption</span>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
