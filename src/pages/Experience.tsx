import { Play, Instagram } from "lucide-react";
import { PageTransition } from "../components/PageTransition";
import { SectionTitle } from "../components/SectionTitle";

export const Experience = () => (
  <PageTransition>
    <section className="py-40 bg-brand-red text-white overflow-hidden min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        <SectionTitle subtitle="04 / Activations">L'Expérience Pop</SectionTitle>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Silver Room */}
          <div className="space-y-8 group">
            <div className="aspect-video rounded-3xl overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/silver-room-exp/1200/675" 
                alt="The Silver Room" 
                className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <Play size={48} />
              </div>
            </div>
            <h3 className="font-display text-4xl uppercase">The Silver Room</h3>
            <p className="text-lg leading-relaxed text-white/80">
              Une expérience immersive qui reconnecte le physique au sensoriel dans un environnement éditorialisé, presque muséal. 
              Un "Cabinet de Curiosités Érotiques" enveloppé de textures brillantes.
            </p>
          </div>

          {/* Mini-Série */}
          <div className="space-y-8 group">
            <div className="aspect-video rounded-3xl overflow-hidden relative">
              <img 
                src="https://picsum.photos/seed/mini-serie/1200/675" 
                alt="Mini-Série Interactive" 
                className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <Instagram size={48} />
              </div>
            </div>
            <h3 className="font-display text-4xl uppercase">Mini-Série Interactive</h3>
            <p className="text-lg leading-relaxed text-white/80">
              "Guess what's inside". Une série virale sur Instagram & TikTok suscitant la curiosité 
              et engageant un public jeune, stylé et libéré.
            </p>
          </div>
        </div>
      </div>
    </section>
  </PageTransition>
);
