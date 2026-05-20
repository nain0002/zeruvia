import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductList from "@/components/ProductList";
import PricingList from "@/components/PricingList";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ProductList />
        <PricingList />
      </main>

      {/* Basic Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-2xl font-bold tracking-tight">ZERUVIA</span>
              <p className="mt-2 text-gray-400 text-sm">
                Premium Rage MP scripts and subscriptions.
              </p>
            </div>
            <div className="text-gray-400 text-sm">
              &copy; {new Date().getFullYear()} Zeruvia. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
