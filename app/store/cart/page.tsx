"use client";

import { Trash2, ShoppingBag, BookOpen, Wrench, Calculator } from "lucide-react";
import Link from "next/link";

const cartItems = [
  {
    id: 1,
    title: "Advanced Mathematics Textbook",
    price: 899,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    type: "book",
    author: "Dr. Sarah Johnson",
    quantity: 1,
  },
  {
    id: 2,
    title: "Scientific Calculator Pro",
    price: 2499,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&q=80",
    type: "tool",
    brand: "Texas Instruments",
    quantity: 1,
  },
  {
    id: 3,
    title: "Chemistry Lab Kit",
    price: 1599,
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&q=80",
    type: "tool",
    brand: "LabTech",
    quantity: 1,
  },
  {
    id: 4,
    title: "Physics Study Guide",
    price: 599,
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    type: "book",
    author: "Prof. Michael Chen",
    quantity: 2,
  },
];

export default function CartPage() {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = Math.round(subtotal * 0.18); // 18% GST
  const total = subtotal + tax;

  return (
    <div className="p-4 md:p-6 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
        <p className="text-gray-600 mt-2">{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-6">
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-24 h-24 object-cover rounded-lg border border-gray-200"
                  />
                  <div className="absolute -top-2 -right-2 bg-gray-800 text-white text-xs px-2 py-1 rounded-full">
                    {item.quantity}
                  </div>
                </div>

                {/* Product Details */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {item.type === 'book' ? (
                          <BookOpen size={16} className="text-blue-600" />
                        ) : (
                          <Wrench size={16} className="text-green-600" />
                        )}
                        <span className="text-sm font-medium text-gray-600 uppercase tracking-wide">
                          {item.type}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600">
                        {item.author ? `By ${item.author}` : `Brand: ${item.brand}`}
                      </p>
                    </div>

                    <button className="text-red-500 hover:text-red-700 p-1">
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-gray-600">Qty:</span>
                      <div className="flex items-center border border-gray-300 rounded">
                        <button className="px-3 py-1 text-gray-600 hover:bg-gray-50">-</button>
                        <span className="px-3 py-1 border-x border-gray-300">{item.quantity}</span>
                        <button className="px-3 py-1 text-gray-600 hover:bg-gray-50">+</button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">₹{item.price * item.quantity}</p>
                      {item.quantity > 1 && (
                        <p className="text-sm text-gray-500">₹{item.price} each</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-fit sticky top-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Order Summary</h2>

          <div className="space-y-3 mb-6">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal ({totalItems} items)</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Shipping</span>
              <span className="text-green-600">FREE</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Tax (GST 18%)</span>
              <span>₹{tax.toLocaleString()}</span>
            </div>
            <hr className="border-gray-200" />
            <div className="flex justify-between text-lg font-semibold text-gray-900">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </div>

          <Link
            href="/store/checkout"
            className="w-full flex items-center justify-center gap-2
                       bg-[#00778B] text-white py-3 px-6 rounded-lg font-medium
                       hover:bg-blue-700 transition-colors shadow-sm"
          >
            <ShoppingBag size={18} />
            Proceed to Checkout
          </Link>

          <p className="text-xs text-gray-500 text-center mt-3">
            Secure checkout • 30-day returns
          </p>
        </div>
      </div>
    </div>
  );
}
