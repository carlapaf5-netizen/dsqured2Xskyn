import { useEffect } from "react";
import { motion } from "motion/react";
import { SectionTitle } from "./SectionTitle";

export const Newsletter = () => {
  useEffect(() => {
    const handleKlaviyo = () => {
      const _klaviyo = (window as any).klaviyo || [];
      // On utilise la méthode standard Klaviyo pour forcer le scan des formulaires
      if (typeof _klaviyo.push === 'function') {
        _klaviyo.push(['refresh']);
        console.log("Newsletter: Klaviyo refresh signal sent");
      }
    };

    // Petit délai pour s'assurer que le DOM est bien rendu par React
    const timeoutId = setTimeout(handleKlaviyo, 500);
    
    // On réessaie une seconde fois un peu plus tard au cas où la connexion est lente
    const retryId = setTimeout(handleKlaviyo, 2500);

    return () => {
      clearTimeout(timeoutId);
      clearTimeout(retryId);
    };
  }, []);

  return (
    <section className="py-24 px-6 border-t border-white/5 bg-brand-black/50">
      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center">
        <div className="max-w-2xl mb-12">
          <SectionTitle subtitle="Newsletter">Join the inner circle</SectionTitle>
        </div>
        
        <div className="w-full max-w-xl bg-white/5 border border-white/10 p-4 md:p-8 rounded-[32px] backdrop-blur-md">
          {/* L'élément CRUCIAL pour Klaviyo - On le garde totalement nu pour éviter les conflits */}
          <div className="klaviyo-form-XTK7AC"></div>
        </div>
        
        <p className="text-[10px] uppercase tracking-widest text-white/20 mt-8 italic">
          Private & Secure. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
};
