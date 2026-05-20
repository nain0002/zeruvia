"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Star } from "lucide-react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sphere } from "@react-three/drei";

function Background3D() {
  return (
    <div className="absolute inset-0 z-0 opacity-40 mix-blend-screen pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5] }}>
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />

        <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
          <Sphere args={[1, 64, 64]} position={[-2, 1, -2]} scale={1.5}>
            <MeshDistortMaterial color="#00f0ff" attach="material" distort={0.4} speed={2} roughness={0.2} metalness={0.8} />
          </Sphere>
        </Float>

        <Float speed={1.5} rotationIntensity={2} floatIntensity={1.5}>
          <Sphere args={[1, 64, 64]} position={[3, -1, -3]} scale={2}>
            <MeshDistortMaterial color="#ff003c" attach="material" distort={0.5} speed={1.5} roughness={0.1} metalness={0.9} />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
}

export default function Hero() {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#050505]">
      {/* 3D Background */}
      <Background3D />

      {/* Animated City Grid/Lines Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_20%,transparent_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border-neon-blue/30 text-sm font-medium text-neon-blue mb-8"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-blue opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-neon-blue"></span>
          </span>
          ZERUVIA 2.0 IS LIVE
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-300 to-gray-600 mb-6 drop-shadow-2xl"
        >
          NEXT-GEN PREMIUM <br className="hidden md:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-pink glow-text">
            GTA-STYLE SaaS
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-4 max-w-2xl mx-auto text-xl md:text-2xl text-gray-400 font-light"
        >
          Advanced architecture, 3D interactive UI, and cinematic experiences for elite server owners.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-6 items-center"
        >
          <Link
            href="#pricing"
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-lg overflow-hidden transition-transform hover:scale-105 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue to-neon-pink opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative flex items-center gap-2 group-hover:text-white transition-colors duration-300">
              EXPLORE ECOSYSTEM <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          {/* Fiverr CTA */}
          <Link
            href="https://www.fiverr.com/s/pdEyX28?utm_source=CopyLink_Mobile"
            target="_blank"
            rel="noopener noreferrer"
            className="group px-8 py-4 glass text-white font-semibold rounded-lg hover:bg-white/10 transition-all border border-green-500/30 hover:border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.1)] hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] flex items-center gap-2"
          >
            <span className="text-green-500 font-black">fi</span> Hire Me on Fiverr
          </Link>
        </motion.div>

        {/* Success Metrics */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 text-gray-500"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">500+</span>
            <span className="text-sm uppercase tracking-widest mt-1">Servers Powered</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex text-yellow-500 mb-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="text-sm uppercase tracking-widest text-white">5.0 Fiverr Rating</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-black text-white">99.9%</span>
            <span className="text-sm uppercase tracking-widest mt-1">Uptime SLA</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none" />
    </div>
  );
}
