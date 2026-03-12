import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Rang Mahal – India's Finest Kurta Collection",
  description:
    "Explore the finest Indian kurtas, sherwanis, and ethnic wear for men, women and kids. Handcrafted elegance for every occasion.",
  keywords: "kurta, sherwani, ethnic wear, Indian fashion, wedding collection, festival wear",
  openGraph: {
    title: "Rang Mahal – India's Finest Kurta Collection",
    description: "Handcrafted Indian ethnic wear for every occasion",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,600&family=Lato:wght@300;400;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
