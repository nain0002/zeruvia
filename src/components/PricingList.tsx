"use client";

import { products } from "../data/products";
import { Check } from "lucide-react";

export default function PricingList() {
  const handleSubscribe = async (productId: string) => {
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: [{ id: productId, quantity: 1 }], isSubscription: true }),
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
    <section id="subscriptions" className="py-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Choose Your Subscription</h2>
          <p className="mt-4 text-xl text-gray-600">Get access to premium features, regular updates, and dedicated support.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {products.filter((p) => p.type === "subscription").map((product) => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow relative flex flex-col">
              {product.price > 20 && (
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4">
                  <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Popular
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-500 mb-6 min-h-[48px]">{product.description}</p>

              <div className="mb-8">
                <span className="text-4xl font-extrabold text-gray-900">${product.price}</span>
                <span className="text-gray-500">/mo</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {/* Simulated features */}
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                  <span className="text-gray-600">Full access to selected scripts</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                  <span className="text-gray-600">Priority support</span>
                </li>
                <li className="flex items-start">
                  <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                  <span className="text-gray-600">Free updates</span>
                </li>
                {product.price > 20 && (
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 shrink-0 mr-3" />
                    <span className="text-gray-600">Custom modifications (1/mo)</span>
                  </li>
                )}
              </ul>

              <button
                onClick={() => handleSubscribe(product.id)}
                className={`w-full py-3 px-4 rounded-md font-semibold text-center transition-colors ${
                  product.price > 20
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                Subscribe Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
