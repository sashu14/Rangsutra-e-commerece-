"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/lib/data";

const steps = ["Contact", "Shipping", "Payment", "Review"];

export default function CheckoutPage() {
    const [step, setStep] = useState(0);
    const [form, setForm] = useState({
        // Contact
        email: "", phone: "",
        // Shipping
        firstName: "", lastName: "", address: "", city: "", state: "", pincode: "",
        // Payment
        paymentMethod: "card",
        cardNumber: "", cardExpiry: "", cardCvv: "", cardName: "",
        upiId: "",
    });
    const [placed, setPlaced] = useState(false);

    const cartItems = [
        { product: products[0], size: "L", qty: 1 },
        { product: products[1], size: "M", qty: 2 },
    ];
    const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
    const discount = Math.round(subtotal * 0.05);
    const total = subtotal - discount;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

    const nextStep = (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 3) setStep(step + 1);
        else setPlaced(true);
    };

    if (placed) {
        return (
            <div style={{ backgroundColor: "#FAF6F0" }} className="min-h-screen flex items-center justify-center px-4">
                <div className="max-w-lg w-full text-center bg-white p-12 border border-[#E8D8C0]">
                    <div className="w-20 h-20 flex items-center justify-center mx-auto mb-6 text-4xl" style={{ backgroundColor: "#F0FAF0", border: "2px solid #2C5F2E" }}>
                        ✓
                    </div>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 700, color: "#8B1A1A", marginBottom: "1rem" }}>
                        Order Confirmed!
                    </h2>
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.9rem", color: "#706050", lineHeight: 1.8, marginBottom: "0.75rem" }}>
                        Thank you for shopping with <strong>Rang Mahal</strong>. Your order has been placed successfully.
                    </p>
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#A08060", marginBottom: "2.5rem" }}>
                        Order ID: <strong style={{ color: "#8B1A1A" }}>RM-20260312-4821</strong><br />
                        A confirmation has been sent to <strong>{form.email || "your email"}</strong>
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <Link href="/products" className="btn-primary">
                            Continue Shopping
                        </Link>
                        <Link href="/" className="btn-secondary">
                            Go to Home
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ backgroundColor: "#FAF6F0" }} className="min-h-screen">
            {/* Header */}
            <div className="py-10 px-6 text-center border-b border-[#E8D8C0]" style={{ backgroundColor: "#FFF9F2" }}>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.8rem, 4vw, 2.6rem)", fontWeight: 700, color: "#1A1A1A" }}>
                    Secure Checkout
                </h1>
                {/* Progress stepper */}
                <div className="flex items-center justify-center gap-0 mt-6 max-w-lg mx-auto">
                    {steps.map((s, i) => (
                        <div key={s} className="flex items-center flex-1">
                            <div className="flex flex-col items-center">
                                <div
                                    className="w-8 h-8 flex items-center justify-center text-sm font-bold"
                                    style={{
                                        backgroundColor: i <= step ? "#8B1A1A" : "#E8D8C0",
                                        color: i <= step ? "white" : "#A08060",
                                        fontFamily: "'Lato', sans-serif",
                                    }}
                                >
                                    {i < step ? "✓" : i + 1}
                                </div>
                                <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.08em", color: i <= step ? "#8B1A1A" : "#A08060", marginTop: "4px", textTransform: "uppercase" }}>
                                    {s}
                                </span>
                            </div>
                            {i < steps.length - 1 && (
                                <div className="flex-1 h-0.5 mx-1" style={{ backgroundColor: i < step ? "#8B1A1A" : "#E8D8C0" }} />
                            )}
                        </div>
                    ))}
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Form */}
                    <div className="lg:col-span-2">
                        <form onSubmit={nextStep} className="bg-white border border-[#E8D8C0] p-8">

                            {/* Step 0: Contact */}
                            {step === 0 && (
                                <div>
                                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: "#8B1A1A", marginBottom: "1.5rem" }}>
                                        Contact Information
                                    </h2>
                                    <div className="space-y-4">
                                        <div>
                                            <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                                                Email Address *
                                            </label>
                                            <input id="checkout-email" required name="email" type="email" value={form.email} onChange={handleChange} className="input-field" placeholder="you@example.com" />
                                        </div>
                                        <div>
                                            <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                                                Phone Number *
                                            </label>
                                            <input id="checkout-phone" required name="phone" type="tel" value={form.phone} onChange={handleChange} className="input-field" placeholder="+91 98765 43210" />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Step 1: Shipping */}
                            {step === 1 && (
                                <div>
                                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: "#8B1A1A", marginBottom: "1.5rem" }}>
                                        Shipping Address
                                    </h2>
                                    <div className="grid grid-cols-2 gap-4">
                                        {[
                                            { id: "checkout-firstname", name: "firstName", label: "First Name", placeholder: "Priya", col: 1, type: "text" },
                                            { id: "checkout-lastname", name: "lastName", label: "Last Name", placeholder: "Sharma", col: 1, type: "text" },
                                            { id: "checkout-address", name: "address", label: "Address", placeholder: "123, MG Road", col: 2, type: "text" },
                                            { id: "checkout-city", name: "city", label: "City", placeholder: "Mumbai", col: 1, type: "text" },
                                            { id: "checkout-state", name: "state", label: "State", placeholder: "Maharashtra", col: 1, type: "text" },
                                            { id: "checkout-pincode", name: "pincode", label: "PIN Code", placeholder: "400001", col: 1, type: "text" },
                                        ].map(({ id, name, label, placeholder, col, type }) => (
                                            <div key={name} className={col === 2 ? "col-span-2" : ""}>
                                                <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                                                    {label} *
                                                </label>
                                                <input
                                                    id={id}
                                                    required
                                                    name={name}
                                                    type={type}
                                                    value={(form as Record<string, string>)[name]}
                                                    onChange={handleChange}
                                                    className="input-field"
                                                    placeholder={placeholder}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Step 2: Payment */}
                            {step === 2 && (
                                <div>
                                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: "#8B1A1A", marginBottom: "1.5rem" }}>
                                        Payment Method
                                    </h2>
                                    {/* Method tabs */}
                                    <div className="flex gap-0 mb-6 border border-[#D4C4A8]">
                                        {[
                                            { id: "pay-card", value: "card", label: "💳 Card" },
                                            { id: "pay-upi", value: "upi", label: "📱 UPI" },
                                            { id: "pay-cod", value: "cod", label: "💵 COD" },
                                        ].map(({ id, value, label }) => (
                                            <button
                                                key={value}
                                                id={id}
                                                type="button"
                                                onClick={() => setForm((p) => ({ ...p, paymentMethod: value }))}
                                                className="flex-1 py-3 transition-all"
                                                style={{
                                                    fontFamily: "'Lato', sans-serif",
                                                    fontSize: "0.8rem",
                                                    fontWeight: form.paymentMethod === value ? 700 : 400,
                                                    backgroundColor: form.paymentMethod === value ? "#8B1A1A" : "white",
                                                    color: form.paymentMethod === value ? "white" : "#706050",
                                                }}
                                            >
                                                {label}
                                            </button>
                                        ))}
                                    </div>

                                    {form.paymentMethod === "card" && (
                                        <div className="space-y-4">
                                            {[
                                                { id: "checkout-card-name", name: "cardName", label: "Name on Card", placeholder: "Priya Sharma", type: "text" },
                                                { id: "checkout-card-number", name: "cardNumber", label: "Card Number", placeholder: "1234 5678 9012 3456", type: "text" },
                                            ].map(({ id, name, label, placeholder, type }) => (
                                                <div key={name}>
                                                    <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                                                        {label} *
                                                    </label>
                                                    <input id={id} required name={name} type={type} value={(form as Record<string, string>)[name]} onChange={handleChange} className="input-field" placeholder={placeholder} />
                                                </div>
                                            ))}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>Expiry *</label>
                                                    <input id="checkout-card-expiry" required name="cardExpiry" type="text" value={form.cardExpiry} onChange={handleChange} className="input-field" placeholder="MM / YY" />
                                                </div>
                                                <div>
                                                    <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>CVV *</label>
                                                    <input id="checkout-card-cvv" required name="cardCvv" type="password" maxLength={4} value={form.cardCvv} onChange={handleChange} className="input-field" placeholder="•••" />
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {form.paymentMethod === "upi" && (
                                        <div>
                                            <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.75rem", letterSpacing: "0.15em", color: "#706050", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                                                UPI ID *
                                            </label>
                                            <input id="checkout-upi-id" required name="upiId" type="text" value={form.upiId} onChange={handleChange} className="input-field" placeholder="yourname@upi" />
                                            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#A08060", marginTop: "0.5rem" }}>
                                                Enter your UPI ID (e.g. name@okicici, name@paytm)
                                            </p>
                                        </div>
                                    )}

                                    {form.paymentMethod === "cod" && (
                                        <div className="p-5 bg-[#FFF9F2] border border-[#E8D8C0] text-center">
                                            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.1rem", color: "#8B1A1A", fontStyle: "italic" }}>
                                                Pay with cash when your order arrives. ₹49 COD charge applies.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Step 3: Review */}
                            {step === 3 && (
                                <div>
                                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", fontWeight: 700, color: "#8B1A1A", marginBottom: "1.5rem" }}>
                                        Review Your Order
                                    </h2>
                                    {cartItems.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 pb-4 mb-4 border-b border-[#E8D8C0]">
                                            <div className="relative w-16 h-20">
                                                <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="64px" />
                                            </div>
                                            <div className="flex-1">
                                                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem", fontWeight: 700, color: "#1A1A1A" }}>{item.product.name}</p>
                                                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#A08060" }}>Size: {item.size} · Qty: {item.qty}</p>
                                                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.9rem", fontWeight: 700, color: "#8B1A1A", marginTop: "4px" }}>
                                                    ₹{(item.product.price * item.qty).toLocaleString("en-IN")}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                    <div className="bg-[#FFF9F2] p-4 mt-2">
                                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#706050" }}>
                                            Delivering to: <strong>{form.address}, {form.city}, {form.state} – {form.pincode}</strong>
                                        </p>
                                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#706050", marginTop: "4px" }}>
                                            Payment: <strong style={{ textTransform: "capitalize" }}>{form.paymentMethod === "card" ? "Credit/Debit Card" : form.paymentMethod === "upi" ? "UPI" : "Cash on Delivery"}</strong>
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Navigation buttons */}
                            <div className="flex justify-between mt-8">
                                {step > 0 && (
                                    <button
                                        type="button"
                                        onClick={() => setStep(step - 1)}
                                        style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#8B1A1A", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, textDecoration: "underline" }}
                                    >
                                        ← Back
                                    </button>
                                )}
                                {step === 0 && <span />}
                                <button id="checkout-next" type="submit" className="btn-primary">
                                    {step < 3 ? "Continue →" : "Place Order"}
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Order summary sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border border-[#E8D8C0] p-6 sticky top-28">
                            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 700, color: "#1A1A1A", marginBottom: "1.25rem", paddingBottom: "1rem", borderBottom: "1px solid #E8D8C0" }}>
                                Order Summary
                            </h3>
                            {cartItems.map((item, idx) => (
                                <div key={idx} className="flex gap-3 mb-4">
                                    <div className="relative w-12 h-16 flex-shrink-0">
                                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="48px" />
                                        <div className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center text-white text-xs" style={{ backgroundColor: "#8B1A1A", fontFamily: "'Lato', sans-serif" }}>
                                            {item.qty}
                                        </div>
                                    </div>
                                    <div>
                                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", fontWeight: 600, color: "#1A1A1A" }}>{item.product.name}</p>
                                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", color: "#A08060" }}>Size: {item.size}</p>
                                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "#8B1A1A" }}>₹{(item.product.price * item.qty).toLocaleString("en-IN")}</p>
                                    </div>
                                </div>
                            ))}
                            <div className="border-t border-[#E8D8C0] pt-4 mt-2 space-y-2">
                                <div className="flex justify-between">
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#706050" }}>Subtotal</span>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }}>₹{subtotal.toLocaleString("en-IN")}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#706050" }}>Discount</span>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#2C5F2E" }}>−₹{discount.toLocaleString("en-IN")}</span>
                                </div>
                                <div className="flex justify-between pt-3 border-t border-[#E8D8C0] mt-1">
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.95rem", fontWeight: 700, color: "#1A1A1A" }}>Total</span>
                                    <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "1rem", fontWeight: 700, color: "#8B1A1A" }}>₹{total.toLocaleString("en-IN")}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
