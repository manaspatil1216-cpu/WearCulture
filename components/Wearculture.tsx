"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";

export default function Wearculture() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-black text-white py-20 px-6 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold mb-4"
        >
          Wearculture
        </motion.h1>

        <p className="max-w-xl mx-auto text-lg mb-6 text-gray-300">
          Premium sportswear & streetwear picks. Style meets performance.
        </p>

        <button className="bg-white text-black px-6 py-3 rounded-2xl font-semibold">
          Shop Now
        </button>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10 text-center">
          Featured Picks
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="bg-white rounded-2xl shadow-md p-4"
            >
              <div className="h-40 bg-gray-200 rounded-xl mb-4" />

              <h3 className="text-xl font-semibold mb-1">
                PUMA Essential Wear
              </h3>

              <div className="flex items-center gap-1 text-yellow-500 mb-3">
                <Star size={16} />
                <Star size={16} />
                <Star size={16} />
                <Star size={16} />
                <Star size={16} />
              </div>

              <button className="w-full bg-black text-white py-2 rounded-xl flex items-center justify-center gap-2">
                <ShoppingBag size={18} />
                Buy via PUMA
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-4">
            About Wearculture
          </h2>

          <p className="text-gray-600">
            Wearculture is your destination for curated sportswear and athleisure.
            We partner with trusted brands like PUMA to bring you stylish,
            reliable, and performance-driven apparel.
          </p>
        </div>
      </section>

      {/* Affiliate Disclosure */}
      <section className="bg-gray-100 py-10 px-6">
        <div className="max-w-4xl mx-auto text-sm text-gray-700">
          <h2 className="text-xl font-semibold mb-2">
            Affiliate Disclosure
          </h2>
          <p>
            Some links on this site are affiliate links. We may earn a commission
            at no extra cost to you.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8 text-center">
        <p className="text-sm">
          © {new Date().getFullYear()} Wearculture
        </p>
      </footer>
    </div>
  );
}
