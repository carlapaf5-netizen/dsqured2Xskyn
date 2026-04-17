import { PageTransition } from "../components/PageTransition";
import { SectionTitle } from "../components/SectionTitle";

export const Ambassador = () => (
  <PageTransition>
    <section className="py-40 bg-brand-black relative min-h-screen">
       <div className="absolute inset-0 opacity-20 pointer-events-none overflow-hidden">
          <h2 className="font-display text-[40vw] text-stroke uppercase leading-none absolute -top-20 -left-20">RODMAN</h2>
       </div>
       
       <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
             <div className="order-2 lg:order-1 space-y-12">
                <SectionTitle subtitle="03 / L'Égérie">Dennis Rodman</SectionTitle>
                <div className="space-y-6 text-xl md:text-2xl font-light leading-relaxed text-white/70">
                  <p>
                    Figure mythique du sport et de la culture pop, il représente à la fois la provocation, 
                    la liberté et une forme de sensualité assumée.
                  </p>
                  <p className="text-white italic font-serif brand-glow brand-pulse">
                    "Rodman ne joue pas un rôle : il incarne une vision du plaisir et de l’attitude décomplexée, sans filtre."
                  </p>
                </div>
                <div className="flex flex-wrap gap-4">
                  {['Punk', 'Iconique', 'Subversif'].map(tag => (
                    <span key={tag} className="px-6 py-2 border border-white/20 rounded-full text-[10px] uppercase tracking-widest">
                      {tag}
                    </span>
                  ))}
                </div>
             </div>
             <div className="order-1 lg:order-2 relative">
                <div className="aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl border border-white/10 relative">
                  <img 
                    src="/images/269d71e297f96ce0799f9d7a7dad05f9.jpg" 
                    alt="Dennis Rodman Campaign" 
                    className="w-full h-full object-cover hover:scale-105 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-8 left-8">
                    <span className="font-display text-7xl text-white/90 uppercase tracking-tighter leading-none block max-w-[200px]">Dennis Rodman</span>
                  </div>
                </div>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-red rounded-full flex items-center justify-center animate-float">
                  <span className="font-display text-white text-2xl uppercase tracking-widest text-center leading-none">Égérie</span>
                </div>
             </div>
          </div>
       </div>
    </section>
  </PageTransition>
);
