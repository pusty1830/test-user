"use client";

import { useState } from "react";
import Link from "next/link";

import {
  ShoppingCart,
  Star,
  BookOpen,
  Wrench,
  GraduationCap,
  Package,
  Tag,
} from "lucide-react";

/* =========================
   CATEGORY DATA
========================= */

const categories = [
  { id: "all", name: "All", icon: GraduationCap },
  { id: "books", name: "Books", icon: BookOpen },
  { id: "tools", name: "Tools", icon: Wrench },
  { id: "kits", name: "Kits", icon: Package },
];

/* =========================
   PRODUCT DATA
========================= */

const products = [
  {
    id: 1,
    title: "Complete React Course",
    price: 1999,
    rating: 4.8,
    category: "books",
    tag: "Best Seller",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7KU5SQmApaEHb8kpdNJ8siQQbe9RJFa-Tdw&s",
  },
  {
    id: 2,
    title: "Next.js Mastery",
    price: 2499,
    rating: 4.7,
    category: "books",
    tag: "Trending",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWmtcaB-RJEGTHnBBNHIPX2AdAlEr2IdYVew&s",
  },
  {
    id: 3,
    title: "DSA Handbook",
    price: 599,
    rating: 4.6,
    category: "books",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80",
  },
  {
    id: 4,
    title: "Physics Formula Book",
    price: 399,
    rating: 4.5,
    category: "books",
    tag: "Recommended",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80",
  },
  {
    id: 5,
    title: "Developer Toolkit",
    price: 1299,
    rating: 4.7,
    category: "tools",
    tag: "New",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaLA6egoxpnXwnwXlAX65M2Ktl7MkeuKOoPw&s",
  },
  {
    id: 6,
    title: "Electronics Learning Kit",
    price: 3499,
    rating: 4.9,
    category: "kits",
    tag: "Top Rated",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQb4fZj7AZZPGKiEkunOipbpw2SWvlaHYuvFA&s",
  },
];

/* =========================
   COMPONENT
========================= */

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold">LearnMama Store</h1>
        <p className="text-gray-600">
          Learn smarter with courses, books & tools
        </p>
      </div>

      {/* Categories */}
      <div className="flex gap-3 flex-wrap mb-8">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full shadow text-sm font-medium transition
                ${
                  activeCategory === cat.id
                    ? "bg-[#00778B] text-white"
                    : "bg-white hover:bg-indigo-50"
                }`}
            >
              <Icon size={16} />
              {cat.name}
            </button>
          );
        })}
      </div>
      <div className="bg-gradient-to-r from-[#00778B] to-indigo-600 text-white rounded-xl shadow-lg p-6 mb-10 flex flex-col md:flex-row justify-between items-center">
        <div>
          <h2 className="text-xl font-bold">Learning Festival Sale 🎉</h2>
          <p className="opacity-90 mt-1">
            Save big on premium learning content
          </p>
        </div>
        <button className="mt-4 md:mt-0 bg-white text-[#00778B] px-6 py-2 rounded-lg font-medium">
          View Offers
        </button>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-lg hover:scale-105 transition
                       overflow-hidden flex flex-col h-[350px]"
          >
            {/* IMAGE (CLICKABLE) */}
            <Link href={`/store/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.title}
                className="h-40 w-full object-cover cursor-pointer"
              />
            </Link>

            {/* CONTENT */}
            <div className="p-4 flex flex-col flex-1">
              <div>
                <div className="flex justify-between items-center mb-2">
                  {/* TITLE (CLICKABLE) */}
                  <Link
                    href={`/store/product/${product.id}`}
                    className="font-semibold text-sm hover:text-[#00778B]"
                  >
                    {product.title}
                  </Link>

                  <span className="flex items-center text-xs text-yellow-500 gap-1">
                    <Star size={14} /> {product.rating}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-indigo-600 mb-3">
                  <Tag size={14} />
                  {product.tag}
                </div>

                <p className="font-bold text-lg">₹{product.price}</p>
              </div>

              {/* ADD TO CART (BOTTOM ALIGNED) */}
              <Link
                href="/store/cart"
                className="mt-auto w-full flex justify-center items-center gap-2
             bg-[#00778B] text-white py-2 cursor-pointer rounded-lg hover:opacity-90"
              >
                <ShoppingCart size={16} />
                Add to Cart
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
