import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { PageTransition } from "../components/PageTransition";
import { SectionTitle } from "../components/SectionTitle";

export const Home = ({ isMuted }: { isMuted: boolean }) => (
  <PageTransition>
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="relative z-10 text-center w-full px-6">
        <h1 className="font-display text-[18vw] leading-[0.75] tracking-tighter uppercase mb-4 text-stroke">
          DSQUARED2
        </h1>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full pointer-events-none">
           <h2 className="font-serif italic text-[10vw] text-brand-red opacity-90 brand-glow brand-pulse">The Silver Touch</h2>
        </div>
      </div>

      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-brand-black/60 z-10" />
        <iframe 
          className="w-full h-full object-cover scale-110 grayscale brightness-50"
          src={`https://www.youtube.com/embed/GrkrQ73FcOw?autoplay=1&mute=${isMuted ? 1 : 0}&loop=1&playlist=GrkrQ73FcOw&controls=0&showinfo=0&rel=0`}
          title="Dsquared2 Campaign Video"
          allow="autoplay; encrypted-media"
        />
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20">
        <Link to="/product" className="group flex flex-col items-center gap-4">
          <span className="text-[10px] uppercase tracking-[0.4em] font-bold group-hover:text-brand-red transition-colors">Discover the Collection</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-[1px] h-16 bg-brand-red" 
          />
        </Link>
      </div>
    </section>

    <section className="py-40 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        <div className="lg:col-span-7">
          <SectionTitle subtitle="01 / Introduction">Désir, Design & Disruption</SectionTitle>
          <div className="space-y-8 text-2xl md:text-4xl font-light leading-tight text-white/90">
            <p>
              Dsquared2 ne se contente pas d’associer deux marques. 
              Cette collaboration devient un <span className="text-brand-red italic font-serif">langage visuel et sensoriel</span>.
            </p>
            <p className="text-white/50 text-xl md:text-2xl">
              Une manière de questionner les frontières entre mode et intimité, 
              entre style et désir, entre provocation et élégance.
            </p>
          </div>
        </div>
        <div className="lg:col-span-5 pt-12">
          <div className="aspect-[3/4] rounded-2xl overflow-hidden relative group shadow-2xl border border-white/10">
            <iframe 
              className="w-full h-full object-cover"
              src="https://www.youtube.com/embed/GrkrQ73FcOw?autoplay=1&mute=1&loop=1&playlist=GrkrQ73FcOw&controls=0&showinfo=0&rel=0"
              title="Dsquared2 Campaign Video"
              allow="autoplay; encrypted-media"
            />
          </div>
        </div>
      </div>
    </section>
  </PageTransition>
);
