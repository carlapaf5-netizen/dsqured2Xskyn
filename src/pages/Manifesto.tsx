import { motion } from "motion/react";
import { PageTransition } from "../components/PageTransition";

export const Manifesto = () => (
  <PageTransition>
    <section className="py-40 px-6 bg-brand-black relative min-h-screen flex items-center">
      <div className="max-w-4xl mx-auto text-center space-y-16">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="space-y-12"
        >
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tighter leading-none">
            Dsquared2, <br/>
            <span className="text-brand-red italic font-serif brand-glow brand-pulse">C’est une attitude.</span>
          </h2>
          
          <div className="space-y-8 text-xl md:text-2xl font-light leading-relaxed text-white/60 text-left md:text-center">
            <p>
              Cette campagne prend position : Elle parle à une génération visuelle, créative, consciente de son corps, 
              de ses désirs, et du pouvoir esthétique de l’intime.
            </p>
            <p>
              Elle installe un ton nouveau dans la communication de produits intimes : 
              luxueux sans être froid, sensuel sans être vulgaire, mode sans être inaccessible.
            </p>
            <div className="pt-12 space-y-4">
              <p className="font-display text-4xl md:text-6xl uppercase tracking-tighter text-white">C’est le droit de désirer avec style.</p>
              <p className="font-serif italic text-3xl md:text-5xl text-brand-red">C’est l’envie de vivre, de ressentir, et d’exister.</p>
              <p className="font-display text-2xl uppercase tracking-[0.5em] text-white/40">Pleinement, librement, visiblement.</p>
            </div>
          </div>
        </motion.div>
        
        <div className="pt-24">
          <button className="px-12 py-6 bg-white text-black font-display uppercase tracking-widest text-sm rounded-full hover:bg-brand-red hover:text-white transition-all">
            Shop the Collab
          </button>
        </div>
      </div>
    </section>
  </PageTransition>
);
