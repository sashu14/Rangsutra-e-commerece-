export interface Product {
    id: number;
    name: string;
    price: number;
    originalPrice?: number;
    category: string;
    subcategory: string;
    colors: string[];
    sizes: string[];
    images: string[];
    rating: number;
    reviews: number;
    isNew?: boolean;
    isBestseller?: boolean;
    description: string;
    fabric: string;
    care: string;
}

export interface Collection {
    id: number;
    name: string;
    image: string;
    slug: string;
    itemCount: number;
}

export const collections: Collection[] = [
    { id: 1, name: "Men's Kurta", image: "https://images.unsplash.com/photo-1658473680584-aca475dc1f26?w=600&q=80", slug: "mens-kurta", itemCount: 48 },
    { id: 2, name: "Women's Kurta", image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&q=80", slug: "womens-kurta", itemCount: 62 },
    { id: 3, name: "Sherwani", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&q=80", slug: "sherwani", itemCount: 24 },
    { id: 4, name: "Palazzo Set", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600&q=80", slug: "palazzo-set", itemCount: 35 },
    { id: 5, name: "Kids", image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=600&q=80", slug: "kids", itemCount: 29 },
    { id: 6, name: "Wedding Collection", image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80", slug: "wedding", itemCount: 41 },
    { id: 7, name: "Casual", image: "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=600&q=80", slug: "casual", itemCount: 53 },
    { id: 8, name: "Festival", image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=600&q=80", slug: "festival", itemCount: 38 },
];

export const products: Product[] = [
    {
        id: 1,
        name: "Royal Brocade Achkan",
        price: 4999,
        originalPrice: 6999,
        category: "Men",
        subcategory: "Sherwani",
        colors: ["#8B1A1A", "#1A1A2E", "#2C5F2E"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        images: [
            "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
            "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
        ],
        rating: 4.8,
        reviews: 124,
        isNew: true,
        description: "A regal brocade achkan crafted in rich silk fabric, adorned with intricate gold zari embroidery. Perfect for weddings and grand celebrations.",
        fabric: "Pure Silk Brocade with Zari",
        care: "Dry Clean Only",
    },
    {
        id: 2,
        name: "Anarkali Kurta Set",
        price: 3499,
        originalPrice: 4500,
        category: "Women",
        subcategory: "Womens Kurta",
        colors: ["#C9A84C", "#8B1A1A", "#4A6FA5"],
        sizes: ["XS", "S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80",
            "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80",
        ],
        rating: 4.9,
        reviews: 231,
        isBestseller: true,
        description: "Flowing Anarkali with delicate thread work and a beautiful layered skirt. A timeless silhouette for the modern Indian woman.",
        fabric: "Chiffon with Georgette",
        care: "Hand Wash / Dry Clean",
    },
    {
        id: 3,
        name: "Nehru Collar Kurta",
        price: 1899,
        category: "Men",
        subcategory: "Mens Kurta",
        colors: ["#2C5F2E", "#1A1A2E", "#FAF6F0"],
        sizes: ["S", "M", "L", "XL", "XXL", "3XL"],
        images: [
            "https://images.unsplash.com/photo-1658473680584-aca475dc1f26?w=800&q=80",
            "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=800&q=80",
        ],
        rating: 4.6,
        reviews: 89,
        isNew: true,
        description: "Classic Nehru collar straight-cut kurta with subtle self-print. Versatile enough for office wear or festive occasions.",
        fabric: "Premium Cotton Silk",
        care: "Machine Wash Cold",
    },
    {
        id: 4,
        name: "Palazzo Suit",
        price: 2799,
        originalPrice: 3500,
        category: "Women",
        subcategory: "Palazzo Set",
        colors: ["#C9A84C", "#8B1A1A", "#5C4827"],
        sizes: ["XS", "S", "M", "L", "XL", "XXL"],
        images: [
            "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800&q=80",
            "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80",
        ],
        rating: 4.7,
        reviews: 167,
        isBestseller: true,
        description: "A graceful three-piece palazzo set featuring a printed kurta, wide-leg palazzo, and matching dupatta.",
        fabric: "Rayon with Embroidery",
        care: "Gentle Machine Wash",
    },
    {
        id: 5,
        name: "Kids Festive Kurta",
        price: 1299,
        originalPrice: 1699,
        category: "Kids",
        subcategory: "Kids",
        colors: ["#8B1A1A", "#C9A84C", "#4A6FA5"],
        sizes: ["2Y", "4Y", "6Y", "8Y", "10Y", "12Y"],
        images: [
            "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=800&q=80",
            "https://images.unsplash.com/photo-1658473680584-aca475dc1f26?w=800&q=80",
        ],
        rating: 4.8,
        reviews: 56,
        isNew: true,
        description: "Adorable festive kurta for little ones with embroidered neckline and comfortable fit. Perfect for Diwali and family celebrations.",
        fabric: "Soft Cotton Blend",
        care: "Machine Wash Warm",
    },
    {
        id: 6,
        name: "Banarasi Silk Kurta",
        price: 5499,
        originalPrice: 7000,
        category: "Men",
        subcategory: "Wedding Collection",
        colors: ["#8B1A1A", "#C9A84C", "#1A1A2E"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        images: [
            "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80",
            "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=800&q=80",
        ],
        rating: 4.9,
        reviews: 312,
        isBestseller: true,
        description: "Luxurious Banarasi silk kurta with handwoven zari motifs. The epitome of Indian craftsmanship and wedding elegance.",
        fabric: "Pure Banarasi Silk",
        care: "Dry Clean Only",
    },
    {
        id: 7,
        name: "Casual Linen Kurta",
        price: 1299,
        category: "Men",
        subcategory: "Casual",
        colors: ["#FAF6F0", "#A0856A", "#2C5F2E"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        images: [
            "https://images.unsplash.com/photo-1516762689617-e1cffcef479d?w=800&q=80",
            "https://images.unsplash.com/photo-1658473680584-aca475dc1f26?w=800&q=80",
        ],
        rating: 4.4,
        reviews: 203,
        description: "Breathable linen kurta for everyday comfort. Effortlessly stylish for casual outings and relaxed occasions.",
        fabric: "Pure Linen",
        care: "Machine Wash Cold",
    },
    {
        id: 8,
        name: "Festival Lehenga Choli",
        price: 7999,
        originalPrice: 10999,
        category: "Women",
        subcategory: "Festival",
        colors: ["#8B1A1A", "#C9A84C", "#4A6FA5"],
        sizes: ["XS", "S", "M", "L", "XL"],
        images: [
            "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?w=800&q=80",
            "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=800&q=80",
        ],
        rating: 4.9,
        reviews: 445,
        isBestseller: true,
        isNew: true,
        description: "A stunning festival lehenga in vibrant colors with heavy embroidery and mirror work. Be the star of every celebration.",
        fabric: "Velvet & Net with Embroidery",
        care: "Dry Clean Only",
    },
];
