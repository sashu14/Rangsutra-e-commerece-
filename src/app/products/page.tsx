"use client";

import { useState, useMemo } from "react";
import { products } from "@/lib/data";
import ProductCard from "@/components/ProductCard";

const SIZE_LIST = ["XS", "S", "M", "L", "XL", "XXL", "3XL"];
const COLOR_LIST = [
    { name: "Maroon", hex: "#8B1A1A" },
    { name: "Gold", hex: "#C9A84C" },
    { name: "Navy", hex: "#1A1A2E" },
    { name: "Green", hex: "#2C5F2E" },
    { name: "Cream", hex: "#FAF6F0" },
    { name: "Blue", hex: "#4A6FA5" },
];
const CATEGORIES = ["All", "Men", "Women", "Kids"];

export default function ProductsPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
    const [selectedColors, setSelectedColors] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState<[number, number]>([0, 12000]);
    const [sortBy, setSortBy] = useState("featured");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSize = (s: string) =>
        setSelectedSizes((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

    const toggleColor = (c: string) =>
        setSelectedColors((p) => (p.includes(c) ? p.filter((x) => x !== c) : [...p, c]));

    const filtered = useMemo(() => {
        let list = [...products];
        if (selectedCategory !== "All") list = list.filter((p) => p.category === selectedCategory);
        if (selectedSizes.length) list = list.filter((p) => p.sizes.some((s) => selectedSizes.includes(s)));
        if (selectedColors.length) list = list.filter((p) => p.colors.some((c) => selectedColors.includes(c)));
        list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);
        if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
        if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
        if (sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
        return list;
    }, [selectedCategory, selectedSizes, selectedColors, priceRange, sortBy]);

    const FilterPanel = () => (
        <div>
            {/* Category */}
            <div className="mb-8">
                <h3 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", fontWeight: 700, marginBottom: "1rem" }}>
                    Category
                </h3>
                <div className="flex flex-col gap-2">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            id={`filter-cat-${cat.toLowerCase()}`}
                            onClick={() => setSelectedCategory(cat)}
                            style={{
                                fontFamily: "'Lato', sans-serif",
                                fontSize: "0.875rem",
                                color: selectedCategory === cat ? "#8B1A1A" : "#706050",
                                fontWeight: selectedCategory === cat ? 700 : 400,
                                textAlign: "left",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                            }}
                        >
                            {selectedCategory === cat && <span style={{ color: "#C9A84C" }}>▶</span>}
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Price */}
            <div className="mb-8">
                <h3 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", fontWeight: 700, marginBottom: "1rem" }}>
                    Price Range
                </h3>
                <div style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", color: "#8B1A1A", fontWeight: 700, marginBottom: "0.75rem" }}>
                    ₹{priceRange[0].toLocaleString("en-IN")} – ₹{priceRange[1].toLocaleString("en-IN")}
                </div>
                <input
                    type="range"
                    id="price-range-max"
                    min={0}
                    max={12000}
                    step={500}
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], +e.target.value])}
                    className="w-full accent-[#8B1A1A]"
                />
            </div>

            {/* Size */}
            <div className="mb-8">
                <h3 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", fontWeight: 700, marginBottom: "1rem" }}>
                    Size
                </h3>
                <div className="flex flex-wrap gap-2">
                    {SIZE_LIST.map((s) => (
                        <button
                            key={s}
                            id={`filter-size-${s}`}
                            onClick={() => toggleSize(s)}
                            className="w-10 h-10 border text-center transition-all"
                            style={{
                                fontFamily: "'Lato', sans-serif",
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                borderColor: selectedSizes.includes(s) ? "#8B1A1A" : "#D4C4A8",
                                backgroundColor: selectedSizes.includes(s) ? "#8B1A1A" : "transparent",
                                color: selectedSizes.includes(s) ? "white" : "#706050",
                            }}
                        >
                            {s}
                        </button>
                    ))}
                </div>
            </div>

            {/* Color */}
            <div className="mb-8">
                <h3 style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem", letterSpacing: "0.2em", color: "#C9A84C", textTransform: "uppercase", fontWeight: 700, marginBottom: "1rem" }}>
                    Color
                </h3>
                <div className="flex flex-wrap gap-3">
                    {COLOR_LIST.map(({ name, hex }) => (
                        <button
                            key={name}
                            id={`filter-color-${name.toLowerCase()}`}
                            onClick={() => toggleColor(hex)}
                            title={name}
                            className="w-7 h-7 rounded-full transition-transform hover:scale-110"
                            style={{
                                backgroundColor: hex,
                                outline: selectedColors.includes(hex) ? `2px solid #C9A84C` : `2px solid transparent`,
                                outlineOffset: "2px",
                                border: "1px solid #E0D0B0",
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Reset */}
            <button
                id="filter-reset"
                onClick={() => {
                    setSelectedCategory("All");
                    setSelectedSizes([]);
                    setSelectedColors([]);
                    setPriceRange([0, 12000]);
                    setSortBy("featured");
                }}
                style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem", color: "#8B1A1A", letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600, textDecoration: "underline" }}
            >
                Clear All Filters
            </button>
        </div>
    );

    return (
        <div style={{ backgroundColor: "#FAF6F0" }}>
            {/* Page header */}
            <div className="py-12 px-6 text-center border-b border-[#E8D8C0]" style={{ backgroundColor: "#FFF9F2" }}>
                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.7rem", letterSpacing: "0.3em", color: "#C9A84C", textTransform: "uppercase", marginBottom: "0.5rem" }}>
                    Our Collection
                </p>
                <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700, color: "#1A1A1A" }}>
                    All Products
                </h1>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
                {/* Top bar */}
                <div className="flex items-center justify-between mb-6">
                    <button
                        id="mobile-filter-toggle"
                        onClick={() => setSidebarOpen(true)}
                        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#D4C4A8]"
                        style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#8B1A1A", textTransform: "uppercase", letterSpacing: "0.1em" }}
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4h18M6 9h12M9 14h6M12 19h0" />
                        </svg>
                        Filters
                    </button>
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#706050" }}>
                        {filtered.length} products
                    </p>
                    <select
                        id="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border border-[#D4C4A8] bg-white px-3 py-2 focus:outline-none focus:border-[#8B1A1A]"
                        style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", color: "#1A1A1A" }}
                    >
                        <option value="featured">Featured</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="rating">Best Rated</option>
                    </select>
                </div>

                <div className="flex gap-8">
                    {/* Sidebar desktop */}
                    <aside className="hidden lg:block w-56 flex-shrink-0">
                        <FilterPanel />
                    </aside>

                    {/* Product grid */}
                    <div className="flex-1">
                        {filtered.length === 0 ? (
                            <div className="text-center py-20">
                                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.5rem", color: "#A08060" }}>
                                    No products match your filters.
                                </p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5">
                                {filtered.map((p) => (
                                    <ProductCard key={p.id} product={p} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile filter drawer */}
            {sidebarOpen && (
                <div className="fixed inset-0 z-50 flex">
                    <div className="flex-1 bg-black bg-opacity-40" onClick={() => setSidebarOpen(false)} />
                    <div className="w-80 bg-white h-full overflow-y-auto p-6">
                        <div className="flex justify-between items-center mb-6">
                            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 700, color: "#8B1A1A" }}>Filters</h2>
                            <button onClick={() => setSidebarOpen(false)} aria-label="Close filters">
                                <svg className="w-6 h-6 text-[#8B1A1A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <FilterPanel />
                    </div>
                </div>
            )}
        </div>
    );
}
