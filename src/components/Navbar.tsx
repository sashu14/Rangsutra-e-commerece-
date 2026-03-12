"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
    { label: "Men", href: "/products?category=Men" },
    { label: "Women", href: "/products?category=Women" },
    { label: "Kids", href: "/products?category=Kids" },
    { label: "Wedding", href: "/products?category=Wedding" },
    { label: "Festival", href: "/products?category=Festival" },
    { label: "Sale", href: "/products?sale=true" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const [cartCount] = useState(2);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <>
            {/* Top announcement bar */}
            <div
                style={{ backgroundColor: "#8B1A1A" }}
                className="text-white text-center py-2 px-4"
            >
                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", letterSpacing: "0.08em" }}>
                    Free Shipping on Orders Above ₹1999 &nbsp;|&nbsp; Use Code <strong>RANGMAHAL10</strong> for 10% Off
                </p>
            </div>

            {/* Main navbar */}
            <nav
                className={`sticky top-0 z-50 transition-all duration-300 ${scrolled
                        ? "bg-white shadow-lg"
                        : "bg-white border-b border-[#E8D8C0]"
                    }`}
            >
                {/* Logo row */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between py-4">
                    {/* Hamburger */}
                    <button
                        id="nav-menu-toggle"
                        className="lg:hidden p-2 text-[#8B1A1A]"
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {menuOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
                        </svg>
                    </button>

                    {/* Logo */}
                    <Link href="/" className="flex flex-col items-center">
                        <span
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "1.9rem",
                                fontWeight: 700,
                                color: "#8B1A1A",
                                letterSpacing: "0.06em",
                                lineHeight: 1,
                            }}
                        >
                            RANG MAHAL
                        </span>
                        <span
                            style={{
                                fontFamily: "'Lato', sans-serif",
                                fontSize: "0.6rem",
                                letterSpacing: "0.3em",
                                color: "#C9A84C",
                                textTransform: "uppercase",
                                marginTop: "2px",
                            }}
                        >
                            Couture Indienne
                        </span>
                    </Link>

                    {/* Icons */}
                    <div className="flex items-center gap-4">
                        {/* Search */}
                        <button id="nav-search" className="text-[#8B1A1A] hover:text-[#C9A84C] transition-colors" aria-label="Search">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                        </button>
                        {/* Account */}
                        <button id="nav-account" className="hidden sm:block text-[#8B1A1A] hover:text-[#C9A84C] transition-colors" aria-label="Account">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </button>
                        {/* Cart */}
                        <Link href="/cart" id="nav-cart" className="relative text-[#8B1A1A] hover:text-[#C9A84C] transition-colors" aria-label="Cart">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            {cartCount > 0 && (
                                <span
                                    className="absolute -top-2 -right-2 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full"
                                    style={{ backgroundColor: "#C9A84C", fontSize: "0.65rem", fontFamily: "'Lato', sans-serif" }}
                                >
                                    {cartCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>

                {/* Desktop nav links */}
                <div className="hidden lg:block border-t border-[#E8D8C0]">
                    <div className="max-w-7xl mx-auto px-6 flex items-center justify-center gap-8 py-3">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                style={{
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: "0.8rem",
                                    letterSpacing: "0.12em",
                                    textTransform: "uppercase",
                                    fontWeight: 600,
                                    color: link.label === "Sale" ? "#8B1A1A" : "#1A1A1A",
                                }}
                                className="hover:text-[#C9A84C] transition-colors relative group"
                            >
                                {link.label}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#C9A84C] group-hover:w-full transition-all duration-300" />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Mobile menu */}
                {menuOpen && (
                    <div className="lg:hidden border-t border-[#E8D8C0] bg-white">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="block px-6 py-3 border-b border-[#F0E8D8] text-[#1A1A1A] hover:text-[#8B1A1A] hover:bg-[#FAF6F0] transition-colors"
                                style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </>
    );
}
