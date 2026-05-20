import { Activity, CreditCard, LayoutDashboard, Settings, Ticket, Zap, Download } from "lucide-react";
import Link from "next/link";

const sidebarLinks = [
  { name: "Overview", icon: LayoutDashboard, href: "/dashboard" },
  { name: "Billing", icon: CreditCard, href: "/dashboard/billing" },
  { name: "Downloads", icon: Download, href: "/dashboard/downloads" },
  { name: "Support", icon: Ticket, href: "/dashboard/support" },
  { name: "Settings", icon: Settings, href: "/dashboard/settings" },
];

import { getServerSession } from "next-auth/next";
import { authOptions } from "../api/auth/[...nextauth]/route";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/api/auth/signin");
  }

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: { subscriptions: true }
  });

  const activeSubscription = user?.subscriptions.find(s => s.status === "active" || s.status === "trialing");
  const planName = activeSubscription
    ? (activeSubscription.plan === process.env.STRIPE_PRICE_ELITE ? "Zeruvia Elite Black"
      : activeSubscription.plan === process.env.STRIPE_PRICE_ENTERPRISE ? "Enterprise"
      : activeSubscription.plan === process.env.STRIPE_PRICE_PRO ? "Professional"
      : activeSubscription.plan === process.env.STRIPE_PRICE_AGENCY ? "Advanced"
      : "Starter")
    : "No active subscription";

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      {/* Sidebar - Glassmorphism */}
      <aside className="w-64 hidden md:flex flex-col border-r border-white/10 glass-panel">
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <Link href="/" className="text-xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">
            ZERUVIA 2.0
          </Link>
        </div>

        <nav className="flex-1 py-6 px-4 space-y-2">
          {sidebarLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-all group"
            >
              <link.icon className="w-5 h-5 group-hover:text-neon-blue transition-colors" />
              <span className="font-medium">{link.name}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="glass p-4 rounded-xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-transparent pointer-events-none" />
            <div className="flex items-center gap-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-bold">System Status</span>
            </div>
            <p className="text-xs text-gray-400">All services operational</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-y-auto relative">
        {/* Ambient background effect */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 blur-[100px] rounded-full pointer-events-none" />

        <header className="h-16 flex items-center justify-between px-8 border-b border-white/10 glass sticky top-0 z-10">
          <h1 className="text-xl font-bold">Dashboard Overview</h1>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-pink p-[1px]">
              <div className="w-full h-full rounded-full bg-[#0a0a0a] flex items-center justify-center text-xs font-bold">
                U
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full space-y-8 relative z-0">
          {/* Welcome Banner */}
          <div className="p-8 rounded-2xl bg-gradient-to-r from-gray-900 to-[#0a0a0a] border border-white/10 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-neon-blue/20 to-transparent pointer-events-none" />
            <h2 className="text-3xl font-black mb-2">Welcome back, {session.user?.name || "User"}.</h2>
            <p className="text-gray-400 max-w-xl">
              {activeSubscription
                ? `Your ${planName} subscription is active. You have 3 pending updates available for your server scripts.`
                : "You currently do not have an active subscription. Visit the pricing page to upgrade."}
            </p>
          </div>

          {/* Widgets Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="glass p-6 rounded-2xl border-white/10 glow-border hover:border-transparent transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-neon-blue/10 rounded-lg text-neon-blue">
                  <Activity className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold px-2 py-1 bg-green-500/20 text-green-400 rounded-full">Live</span>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-1">Active Players</h3>
              <p className="text-3xl font-black">1,204</p>
            </div>

            <div className="glass p-6 rounded-2xl border-white/10 glow-border hover:border-transparent transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-neon-pink/10 rounded-lg text-neon-pink">
                  <Zap className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-1">Server CPU Load</h3>
              <p className="text-3xl font-black">42%</p>
              <div className="w-full bg-gray-800 h-1.5 mt-4 rounded-full overflow-hidden">
                <div className="bg-neon-pink h-full w-[42%]" />
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border-white/10 glow-border hover:border-transparent transition-all">
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-neon-purple/10 rounded-lg text-neon-purple">
                  <Ticket className="w-6 h-6" />
                </div>
              </div>
              <h3 className="text-gray-400 text-sm font-medium mb-1">Open Tickets</h3>
              <p className="text-3xl font-black">0</p>
              <p className="text-xs text-gray-500 mt-2">Awesome! No issues reported.</p>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass rounded-2xl border border-white/10 p-6">
             <h3 className="text-lg font-bold mb-6">Recent Activity</h3>
             <div className="space-y-4">
                {[1,2,3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                     <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
                           <Download className="w-5 h-5 text-gray-400" />
                        </div>
                        <div>
                           <p className="font-medium">Script Update V2.{i}.0</p>
                           <p className="text-sm text-gray-500">Advanced Police System downloaded</p>
                        </div>
                     </div>
                     <span className="text-sm text-gray-500">{i} days ago</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
