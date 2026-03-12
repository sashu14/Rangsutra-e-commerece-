"use client";

import Link from "next/link";

const footerLinks = {
    Shop: [
        { label: "Men's Collection", href: "/products?category=Men" },
        { label: "Women's Collection", href: "/products?category=Women" },
        { label: "Kids", href: "/products?category=Kids" },
        { label: "Wedding Collection", href: "/products?category=Wedding" },
        { label: "Festival Wear", href: "/products?category=Festival" },
        { label: "New Arrivals", href: "/products?filter=new" },
    ],
    Help: [
        { label: "Size Guide", href: "#" },
        { label: "Track Order", href: "#" },
        { label: "Shipping Policy", href: "#" },
        { label: "Return & Exchange", href: "#" },
        { label: "FAQs", href: "#" },
    ],
    Company: [
        { label: "About Us", href: "#" },
        { label: "Craftsmanship", href: "#" },
        { label: "Sustainability", href: "#" },
        { label: "Press", href: "#" },
        { label: "Careers", href: "#" },
    ],
};

export default function Footer() {
    return (
        <footer style={{ backgroundColor: "#1A1A1A", color: "#E8D8C0" }}>
            {/* Top section */}
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
                    {/* Brand */}
                    <div className="lg:col-span-2 pr-8">
                        <h2
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "2rem",
                                fontWeight: 700,
                                color: "#C9A84C",
                                letterSpacing: "0.06em",
                            }}
                        >
                            RANG MAHAL
                        </h2>
                        <p
                            style={{
                                fontFamily: "'Lato', sans-serif",
                                fontSize: "0.7rem",
                                letterSpacing: "0.25em",
                                color: "#A08060",
                                marginBottom: "1.5rem",
                                marginTop: "2px",
                            }}
                        >
                            COUTURE INDIENNE
                        </p>
                        <p
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "1rem",
                                color: "#A08060",
                                lineHeight: 1.8,
                                fontStyle: "italic",
                            }}
                        >
                            Celebrating the art of Indian craftsmanship since 2010. Every stitch tells a story of heritage, elegance, and timeless beauty.
                        </p>

                        {/* Social Icons */}
                        <div className="flex gap-4 mt-6">
                            {[
                                {
                                    label: "Instagram", icon: (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
                                    )
                                },
                                {
                                    label: "Facebook", icon: (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                                    )
                                },
                                {
                                    label: "Pinterest", icon: (
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" /></svg>
                                    )
                                },
                            ].map(({ label, icon }) => (
                                <a
                                    key={label}
                                    href="#"
                                    aria-label={label}
                                    className="w-9 h-9 flex items-center justify-center border border-[#3A3A3A] text-[#A08060] hover:border-[#C9A84C] hover:text-[#C9A84C] transition-colors"
                                >
                                    {icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([section, links]) => (
                        <div key={section}>
                            <h3
                                style={{
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: "0.75rem",
                                    letterSpacing: "0.2em",
                                    textTransform: "uppercase",
                                    color: "#C9A84C",
                                    marginBottom: "1.25rem",
                                    fontWeight: 700,
                                }}
                            >
                                {section}
                            </h3>
                            <ul className="space-y-3">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#A08060" }}
                                            className="hover:text-[#E8D8C0] transition-colors"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Newsletter */}
                <div className="mt-14 pt-10 border-t border-[#2A2A2A]">
                    <div className="max-w-lg mx-auto text-center">
                        <h3
                            style={{
                                fontFamily: "'Cormorant Garamond', serif",
                                fontSize: "1.6rem",
                                color: "#E8D8C0",
                                marginBottom: "0.5rem",
                            }}
                        >
                            Join the Rang Mahal Family
                        </h3>
                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#706050", marginBottom: "1.5rem" }}>
                            Subscribe for exclusive offers, new arrivals & style inspiration
                        </p>
                        <form
                            onSubmit={(e) => e.preventDefault()}
                            className="flex gap-0"
                        >
                            <input
                                id="newsletter-email"
                                type="email"
                                placeholder="Your email address"
                                className="flex-1 px-4 py-3 bg-[#2A2A2A] border border-[#3A3A3A] text-[#E8D8C0] placeholder-[#706050] focus:outline-none focus:border-[#C9A84C] transition-colors"
                                style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.875rem" }}
                            />
                            <button
                                type="submit"
                                id="newsletter-submit"
                                className="px-6 py-3 text-white font-semibold transition-all"
                                style={{
                                    backgroundColor: "#C9A84C",
                                    fontFamily: "'Lato', sans-serif",
                                    fontSize: "0.8rem",
                                    letterSpacing: "0.1em",
                                    textTransform: "uppercase",
                                }}
                                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#A88B38")}
                                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#C9A84C")}
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div style={{ backgroundColor: "#111111" }} className="py-5 px-6">
                <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#605040" }}>
                        © 2026 Rang Mahal. All Rights Reserved.
                    </p>
                    <div className="flex items-center gap-2">
                        {["visa", "mc", "upi", "gpay"].map((m) => (
                            <div
                                key={m}
                                className="px-2 py-1 border border-[#2A2A2A] text-[#605040]"
                                style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.65rem", letterSpacing: "0.05em", textTransform: "uppercase" }}
                            >
                                {m === "mc" ? "Mastercard" : m === "upi" ? "UPI" : m === "gpay" ? "GPay" : "Visa"}
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-4">
                        {["Privacy Policy", "Terms"].map((t) => (
                            <a
                                key={t}
                                href="#"
                                style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#605040" }}
                                className="hover:text-[#C9A84C] transition-colors"
                            >
                                {t}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
