"use client";

import { motion } from "framer-motion";
import { Check, Zap, Shield, Crown, Diamond } from "lucide-react";
import { useState } from "react";

const plans = [
  {
    name: "Starter",
    price: 19,
    icon: Zap,
    description: "Essential systems for new servers.",
    features: ["Core Scripts Access", "Community Support", "Basic Updates", "Standard UI"],
    color: "from-gray-500 to-gray-700",
    priceId: "price_1TYVPN3apRNSn6UYrPID9r3v"
  },
  {
    name: "Advanced",
    price: 49,
    icon: Shield,
    description: "Enhanced features for growing communities.",
    features: ["All Starter Features", "Priority Support", "Advanced Anti-cheat", "Custom UI Elements"],
    color: "from-blue-500 to-cyan-400",
    priceId: "price_1TYVPt3apRNSn6UYmzN9Xme2"
  },
  {
    name: "Professional",
    price: 99,
    icon: Crown,
    description: "Full suite for serious roleplay servers.",
    features: ["All Advanced Features", "1-on-1 Onboarding", "Custom Script Modifications", "Weekly Updates", "Server Optimization"],
    color: "from-neon-pink to-purple-600",
    popular: true,
    priceId: "price_1TYVQi3apRNSn6UY1CJrC6k1" // Mapping Pro to Agency price ID conceptually
  },
  {
    name: "Enterprise",
    price: 199,
    icon: Diamond,
    description: "Dedicated resources for massive playerbases.",
    features: ["All Pro Features", "Dedicated Account Manager", "Custom Launcher", "Priority Bug Fixes", "Custom Discord Bot"],
    color: "from-green-400 to-emerald-600",
    priceId: "price_1TYVRJ3apRNSn6UYoxViqSLD"
  },
  {
    name: "Zeruvia Elite Black",
    price: 499,
    icon: Crown,
    description: "The ultimate white-glove AAA experience.",
    features: ["Everything Included", "24/7 Phone Support", "Custom Game Modes", "Full Source Code Access", "Private Server Hosting"],
    color: "from-elite-gold to-yellow-600",
    elite: true,
    priceId: "price_1TYVQF3apRNSn6UY9s8BPvU4"
  },
];

export default function PricingList() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("monthly");
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleCheckout = async (planName: string, priceId: string) => {
    try {
      setLoadingPlan(planName);
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          priceId: priceId,
          isSubscription: true
        }),
      });
      const data = await response.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("No checkout URL returned:", data.error);
        alert("Checkout failed to initialize. Please try again.");
      }
    } catch (error) {
      console.error("Error creating checkout session", error);
      alert("Checkout failed. Check console for details.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <section id="pricing" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-purple/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight"
          >
            PREMIUM <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">SUBSCRIPTIONS</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            Choose the tier that matches your ambition. Cancel anytime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 inline-flex items-center p-1 glass rounded-full"
          >
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${billingCycle === "monthly" ? "bg-white text-black" : "text-gray-400 hover:text-white"}`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${billingCycle === "yearly" ? "bg-white text-black" : "text-gray-400 hover:text-white"}`}
            >
              Yearly <span className="ml-1 text-neon-pink text-xs">-20%</span>
            </button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6">
          {plans.map((plan, index) => {
            const price = billingCycle === "yearly" ? Math.floor(plan.price * 0.8) : plan.price;

            return (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className={`relative p-[1px] rounded-2xl ${plan.popular ? "glow-border" : ""} ${plan.elite ? "glow-border bg-gradient-to-b from-elite-gold to-black" : ""}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-neon-pink to-purple-600 text-white text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest z-20 shadow-lg shadow-neon-pink/50">
                    Recommended
                  </div>
                )}
                {plan.elite && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-elite-gold text-black text-xs font-black px-4 py-1 rounded-full uppercase tracking-widest z-20 shadow-lg shadow-elite-gold/50">
                    Invite Only
                  </div>
                )}

                <div className={`h-full glass rounded-2xl p-6 flex flex-col bg-[#0a0a0a]/80 backdrop-blur-xl relative z-10 ${plan.elite ? "border-elite-gold/30" : "border-white/10"}`}>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${plan.color} p-0.5 mb-6`}>
                    <div className="w-full h-full bg-[#0a0a0a] rounded-[7px] flex items-center justify-center">
                      <plan.icon className={`w-6 h-6 ${plan.elite ? "text-elite-gold" : "text-white"}`} />
                    </div>
                  </div>

                  <h3 className={`text-xl font-bold mb-2 ${plan.elite ? "text-elite-gold" : "text-white"}`}>{plan.name}</h3>
                  <p className="text-gray-400 text-sm mb-6 min-h-[40px]">{plan.description}</p>

                  <div className="mb-8">
                    <span className="text-4xl font-black text-white">${price}</span>
                    <span className="text-gray-500">/mo</span>
                  </div>

                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <Check className={`w-5 h-5 shrink-0 ${plan.elite ? "text-elite-gold" : "text-neon-blue"}`} />
                        <span className="text-sm text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handleCheckout(plan.name, plan.priceId)}
                    disabled={loadingPlan === plan.name}
                    className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-300 relative overflow-hidden group ${
                      plan.popular
                        ? "bg-white text-black hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.3)]"
                        : plan.elite
                          ? "bg-elite-gold text-black hover:scale-105 shadow-[0_0_20px_rgba(255,215,0,0.3)]"
                          : "glass text-white hover:bg-white/10"
                    } ${loadingPlan === plan.name ? "opacity-50 cursor-not-allowed" : ""}`}
                  >
                    <span className="relative z-10">{loadingPlan === plan.name ? "Loading..." : "Get Started"}</span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
