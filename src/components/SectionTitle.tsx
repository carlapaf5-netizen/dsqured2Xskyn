import React from "react";
import { motion } from "motion/react";

export const SectionTitle = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="mb-16">
    {subtitle && <motion.p 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      className={`font-display uppercase tracking-[0.3em] text-xs mb-4 ${light ? 'text-black/40' : 'text-brand-red'}`}
    >
      {subtitle}
    </motion.p>}
    <motion.h2 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      className={`text-6xl md:text-9xl font-display uppercase leading-[0.85] tracking-tighter ${light ? 'text-brand-black' : 'text-white'}`}
    >
      {children}
    </motion.h2>
  </div>
);
