import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PricingList from "@/components/PricingList";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#050505] selection:bg-neon-pink selection:text-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <PricingList />
      </main>

      {/* Basic Footer */}
      <footer className="bg-[#0a0a0a] border-t border-white/10 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">ZERUVIA 2.0</span>
              <p className="mt-2 text-gray-500 text-sm">
                Next-Gen Premium GTA-Style SaaS Platform.
              </p>
            </div>
            <div className="text-gray-600 text-sm font-medium tracking-widest uppercase">
              &copy; {new Date().getFullYear()} Zeruvia Architecture.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
