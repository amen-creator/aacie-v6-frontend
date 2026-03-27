"use client";

import { motion } from "framer-motion";
import { Activity, ShieldAlert, Cpu } from "lucide-react";
import dynamic from "next/dynamic";

const CyberGlobe = dynamic(() => import("@/components/3d/Globe"), { ssr: false });

export default function Home() {
  return (
    <main className="flex-1 p-6 md:p-12">
      {/* Header */}
      <header className="mb-10 text-center relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#10b981] to-transparent opacity-50"></div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-widest uppercase bg-gradient-to-br from-[#10b981] to-[#3b82f6] text-transparent bg-clip-text font-[family-name:var(--font-rajdhani)] mt-4">
          AACIE V6 MISSION CONTROL
        </h1>
        <p className="font-[family-name:var(--font-mono)] text-[#10b981] tracking-[0.2em] mt-2 text-sm uppercase">
          // Autonomous Intelligence Swarm & Global Radar //
        </p>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Metrics) */}
        <div className="space-y-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-6 neon-border"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-[family-name:var(--font-rajdhani)] text-2xl text-[#3b82f6]">حالة النظام</h2>
              <Cpu className="text-[#10b981]" />
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-[#94a3b8]">محرك الاستدلال</span>
                <span className="font-[family-name:var(--font-mono)] text-[#10b981]">Llama-3 70B</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#94a3b8]">الذاكرة</span>
                <span className="font-[family-name:var(--font-mono)] text-[#3b82f6]">pgvector DB</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-6 neon-border"
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-[family-name:var(--font-rajdhani)] text-2xl text-[#ef4444]">تنبيهات طارئة</h2>
              <ShieldAlert className="text-[#ef4444]" />
            </div>
            <p className="text-sm text-[#94a3b8] font-[family-name:var(--font-cairo)]">
              لا توجد تقارير عاجلة حالياً. السرب يراقب 24/7.
            </p>
          </motion.div>
        </div>

        {/* Center Canvas (3D Globe) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-panel relative overflow-hidden flex flex-col items-center justify-center min-h-[500px]"
        >
          <div className="absolute top-4 left-6 z-10 flex items-center space-x-2 space-x-reverse">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#10b981]"></span>
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#10b981] text-xs tracking-widest">
              LIVE RADAR ACTIVE
            </span>
          </div>
          
          {/* Real Three.js Canvas */}
          <CyberGlobe />

        </motion.div>
      </div>
    </main>
  );
}
