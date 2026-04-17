/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  Menu, 
  X, 
  Volume2, 
  VolumeX 
} from "lucide-react";
import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// --- Pages ---
import { Home } from "./pages/Home";
import { Product } from "./pages/Product";
import { Ambassador } from "./pages/Ambassador";
import { Experience } from "./pages/Experience";
import { Manifesto } from "./pages/Manifesto";
import { Newsletter } from "./components/Newsletter";

// --- Main App ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  return (
    <Router>
      <div className="relative bg-brand-black text-white selection:bg-brand-red selection:text-white min-h-screen">
        {/* Custom Cursor / Noise Overlay */}
        <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

        {/* Navigation */}
        <nav className="fixed top-0 w-full z-[90] px-6 py-8 flex justify-between items-center mix-blend-difference">
          <Link to="/" className="flex flex-col cursor-pointer" onClick={() => setIsMenuOpen(false)}>
            <span className="font-display text-3xl tracking-tighter leading-none">DSQUARED2</span>
          </Link>
          
          <div className="flex items-center gap-8">
            <button 
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 border border-white/20 rounded-full hover:bg-white hover:text-black transition-all"
            >
              {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
            </button>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Fullscreen Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -100 }}
              className="fixed inset-0 z-[80] bg-brand-red flex flex-col items-center justify-center p-6"
            >
              <div className="flex flex-col gap-4 text-center">
                {[
                  { name: 'Presentation', path: '/' },
                  { name: 'The Silver Touch', path: '/product' },
                  { name: 'Dennis Rodman', path: '/ambassador' },
                  { name: 'Experience', path: '/experience' },
                  { name: 'Manifesto', path: '/manifesto' }
                ].map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className="font-display text-6xl md:text-8xl uppercase tracking-tighter hover:text-brand-black transition-colors"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Routes */}
        <main>
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home isMuted={isMuted} />} />
              <Route path="/product" element={<Product />} />
              <Route path="/ambassador" element={<Ambassador />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/manifesto" element={<Manifesto />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Newsletter />

        {/* Footer */}
        <footer className="py-24 px-6 border-t border-white/10 bg-brand-black">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex flex-col items-center md:items-start">
              <span className="font-display text-4xl tracking-tighter">DSQUARED2</span>
            </div>
            <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">© 2026 DSQUARED2</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

