"use client";

import { products } from "../data/products";
import { ShoppingCart } from "lucide-react";

export default function ProductList() {
  const handleBuy = async (productId: string) => {
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: [{ id: productId, quantity: 1 }] }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Error creating checkout session", error);
    }
  };

  return (
    <section id="scripts" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Trending Scripts</h2>
          <p className="mt-4 text-lg text-gray-600">Discover our most popular Rage MP resources.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.filter((p) => p.type === "script").map((product) => (
            <div key={product.id} className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-w-16 aspect-h-9 bg-gray-100 relative">
                {/* Placeholder for product image */}
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-400 group-hover:bg-gray-300 transition-colors">
                  <span className="text-sm font-medium">No Image</span>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{product.name}</h3>
                    <p className="text-sm text-gray-500 mb-4">{product.description}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-auto">
                  <div className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</div>
                  <button
                    onClick={() => handleBuy(product.id)}
                    className="flex items-center justify-center p-2 bg-black text-white rounded-md hover:bg-gray-800 transition-colors"
                    aria-label="Add to cart"
                  >
                    <ShoppingCart className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
