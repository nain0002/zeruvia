import Link from "next/link";

export default function Hero() {
  return (
    <div className="relative bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
            Premium Rage MP Scripts <br className="hidden md:block" />
            <span className="text-blue-600">Elevate Your Server</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            Join the Zeruvia platform to access top-tier scripts, comprehensive subscriptions, and a community dedicated to high-quality GTA V roleplay servers.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link
              href="#scripts"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 md:text-lg transition-colors"
            >
              Browse Scripts
            </Link>
            <Link
              href="#subscriptions"
              className="inline-flex items-center justify-center px-8 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 md:text-lg transition-colors"
            >
              View Subscriptions
            </Link>
          </div>
        </div>
      </div>
      {/* Decorative background elements */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-white to-transparent pointer-events-none"></div>
    </div>
  );
}
