"use client";

import { motion } from "framer-motion";
import { Server, Shield, Cpu, Code, Database, Headphones } from "lucide-react";

const services = [
  {
    title: "FiveM Development",
    description: "Custom frameworks, optimized scripts, and full server setups.",
    icon: Server,
    color: "from-neon-blue to-cyan-500"
  },
  {
    title: "RageMP Systems",
    description: "C# & Node.js backend development for massive player counts.",
    icon: Code,
    color: "from-neon-pink to-red-500"
  },
  {
    title: "Discord Automation",
    description: "Advanced bot integration linking game databases to Discord.",
    icon: Cpu,
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "Anti-Cheat Solutions",
    description: "Kernel-level analysis and custom server-side exploit prevention.",
    icon: Shield,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Database Optimization",
    description: "MySQL/PostgreSQL tuning for zero-latency queries.",
    icon: Database,
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "24/7 Priority Support",
    description: "White-glove technical assistance when you need it most.",
    icon: Headphones,
    color: "from-pink-500 to-rose-500"
  }
];

export default function Services() {
  return (
    <section id="scripts" className="py-24 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-blue/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight uppercase"
          >
            Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink">Ecosystem</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-400"
          >
            Enterprise-grade solutions for next-generation roleplay servers.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{
                scale: 1.05,
                rotateY: 5,
                rotateX: -5,
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
              }}
              style={{ transformPerspective: 1000 }}
              className="glass p-8 rounded-2xl border border-white/10 relative group overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-[1px] mb-6`}>
                <div className="w-full h-full bg-[#0a0a0a] rounded-[11px] flex items-center justify-center">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
              </div>

              <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-neon-blue group-hover:to-neon-pink transition-all duration-300">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
