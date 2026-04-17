import { motion } from "motion/react";
import { ShieldCheck, Sparkles } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { SectionTitle } from "../components/SectionTitle";

export const Product = () => {
  return (
    <PageTransition>
      <section className="py-40 bg-white text-brand-black overflow-hidden min-h-screen">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start mb-32">
            <div className="max-w-3xl">
              <SectionTitle subtitle="02 / The Product" light>The Silver Touch</SectionTitle>
              <p className="text-2xl md:text-3xl font-serif italic text-brand-red -mt-8 mb-8">Édition Limitée</p>
              <p className="text-lg md:text-xl leading-relaxed max-w-xl">
                Le packaging “The Silver Touch” cristallise cette intention : mystérieux, tactile, statutaire. 
                Il symbolise une nouvelle manière de penser le corps, non comme un tabou, mais comme un espace d’expression.
              </p>
            </div>
            <div className="mt-12 md:mt-0 flex flex-col items-end">
              <div className="w-32 h-32 rounded-full silver-gradient border border-black/10 animate-float" />
              <p className="mt-4 font-display text-4xl uppercase tracking-tighter">Premium</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div className="relative group">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative aspect-square silver-gradient rounded-[40px] shadow-2xl flex items-center justify-center p-16 overflow-hidden"
              >
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
                 <div className="relative z-10 flex flex-col items-center text-center gap-12">
                    <div className="flex flex-col items-center">
                      <span className="font-display text-6xl tracking-tighter">DSQUARED2</span>
                    </div>
                    <div className="h-[1px] w-32 bg-black/20" />
                    <p className="font-display uppercase tracking-[0.3em] text-xs font-bold">The Silver Touch</p>
                 </div>
              </motion.div>
              <div className="absolute -bottom-12 -right-12 bg-brand-black text-white p-10 rounded-3xl shadow-2xl max-w-xs">
                <h4 className="font-display text-xl uppercase mb-4">L'Objet de Désir</h4>
                <p className="text-xs text-white/60 leading-relaxed uppercase tracking-widest">
                  Un pack argenté opaque contenant préservatifs, lubrifiants et accessoires exclusifs.
                </p>
              </div>
            </div>

            <div className="space-y-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {[
                  { title: "Préservatifs", desc: "Technologie avancée, sensation seconde peau.", icon: <ShieldCheck className="text-brand-red" /> },
                  { title: "Lubrifiants", desc: "Formule premium, texture soyeuse.", icon: <Sparkles className="text-brand-red" /> },
                  { title: "Accessoires", desc: "Stickers, badges et foulards co-brandés.", icon: <Sparkles className="text-brand-red" /> },
                  { title: "Packaging", desc: "Mylar, Aluminium brossé, Similicuir.", icon: <Sparkles className="text-brand-red" /> }
                ].map((item, i) => (
                  <div key={i} className="p-8 border border-black/5 rounded-2xl hover:bg-black/5 transition-colors">
                    <div className="mb-4">{item.icon}</div>
                    <h5 className="font-display uppercase text-sm tracking-widest mb-2">{item.title}</h5>
                    <p className="text-xs text-black/50 leading-relaxed uppercase">{item.desc}</p>
                  </div>
                ))}
              </div>
              <p className="text-sm uppercase tracking-[0.2em] font-bold border-l-2 border-brand-red pl-6">
                "Ce n’est pas ce qu’il contient qui compte, mais ce qu’il évoque : l’audace, le mystère et le plaisir assumé."
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
