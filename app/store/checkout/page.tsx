"use client";

import {
  CreditCard,
  User,
  Mail,
  Phone,
  CheckCircle,
  MapPin,
  Home,
} from "lucide-react";
import { useState } from "react";

export default function CheckoutPage() {
  const [success, setSuccess] = useState(false);

  /* ======================
     SUCCESS PAGE
  ====================== */
  if (success) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center max-w-md">
          <CheckCircle
            size={48}
            className="text-green-500 mx-auto mb-4"
          />
          <h2 className="text-xl font-bold mb-2">
            Order Successful!
          </h2>
          <p className="text-gray-600">
            You will get access to your course shortly.
          </p>
        </div>
      </div>
    );
  }

  /* ======================
     CHECKOUT PAGE
  ====================== */
  return (
    <div className="p-4 md:p-6 bg-gray-100 min-h-screen">

      <h1 className="text-2xl font-bold mb-6">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT – Address Form */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6 space-y-6">

          <h2 className="font-semibold text-lg">
            Billing & Shipping Address
          </h2>

          {/* Name */}
          <div className="flex items-center gap-3 bg-gray-50 shadow-sm rounded-lg px-4 py-3">
            <User className="text-gray-400" size={18} />
            <input
              placeholder="Full Name"
              className="w-full bg-transparent outline-none"
            />
          </div>

          {/* Email */}
          <div className="flex items-center gap-3 bg-gray-50 shadow-sm rounded-lg px-4 py-3">
            <Mail className="text-gray-400" size={18} />
            <input
              placeholder="Email Address"
              className="w-full bg-transparent outline-none"
            />
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3 bg-gray-50 shadow-sm rounded-lg px-4 py-3">
            <Phone className="text-gray-400" size={18} />
            <input
              placeholder="Phone Number"
              className="w-full bg-transparent outline-none"
            />
          </div>

          {/* Address */}
          <div className="flex items-start gap-3 bg-gray-50 shadow-sm rounded-lg px-4 py-3">
            <MapPin className="text-gray-400 mt-1" size={18} />
            <textarea
              placeholder="Street Address"
              rows={3}
              className="w-full bg-transparent outline-none resize-none"
            />
          </div>

          {/* City & Pincode */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 bg-gray-50 shadow-sm rounded-lg px-4 py-3">
              <Home className="text-gray-400" size={18} />
              <input
                placeholder="City"
                className="w-full bg-transparent outline-none"
              />
            </div>

            <div className="flex items-center gap-3 bg-gray-50 shadow-sm rounded-lg px-4 py-3">
              <MapPin className="text-gray-400" size={18} />
              <input
                placeholder="Pincode"
                className="w-full bg-transparent outline-none"
              />
            </div>
          </div>
        </div>

        {/* RIGHT – Order Summary */}
        <div className="bg-white rounded-xl shadow-lg p-6 h-fit">

          <h2 className="font-semibold text-lg mb-4">
            Order Summary
          </h2>

          <div className="flex justify-between text-gray-600 mb-2">
            <span>Complete React Course</span>
            <span>₹1999</span>
          </div>

          <hr className="my-3" />

          <div className="flex justify-between font-bold text-lg mb-6">
            <span>Total</span>
            <span>₹1999</span>
          </div>

          <button
            onClick={() => setSuccess(true)}
            className="w-full bg-[#00778B] text-white py-3 rounded-lg
                       flex items-center justify-center gap-2
                       hover:opacity-90 transition"
          >
            <CreditCard size={18} />
            Place Order
          </button>
        </div>

      </div>
    </div>
  );
}
