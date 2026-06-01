import React, { useEffect, useState, useRef } from 'react';
import { Lock, ArrowRight, EyeOff, Eye, ChevronRight } from 'lucide-react';

const COLORS = {
  noir: '#070707', // Encore plus profond
  or: '#C9963A',
  ivoire: '#F7F3ED',
};

// Hook pour suivre la souris et créer l'effet "Spotlight" (lampe torche)
const useMousePosition = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    
    const handleMouseOver = (e) => {
      if (e.target.closest('.interactive-element')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return { ...mousePosition, isHovering };
};

// Effet de pellicule photo pour un rendu "Premium Imprimé"
const FilmGrain = () => (
  <div className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.04] mix-blend-overlay" 
       style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
  </div>
);

// Curseur personnalisé qui réagit aux éléments
const CustomCursor = ({ x, y, isHovering }) => {
  // Désactivé sur mobile
  if (typeof window !== 'undefined' && window.innerWidth < 768) return null;
  
  return (
    <div 
      className="pointer-events-none fixed top-0 left-0 z-[100] transition-all duration-300 ease-out mix-blend-difference"
      style={{
        transform: `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`,
        width: isHovering ? '80px' : '16px',
        height: isHovering ? '80px' : '16px',
        backgroundColor: COLORS.ivoire,
        borderRadius: '50%',
        opacity: isHovering ? 0.8 : 1
      }}
    />
  );
};

const TheGate = ({ onEnter }) => {
  const [isUnlocking, setIsUnlocking] = useState(false);

  const handleUnlock = () => {
    setIsUnlocking(true);
    setTimeout(onEnter, 1500); // Temps de l'animation d'ouverture
  };

  return (
    <div className={`fixed inset-0 z-[200] bg-[#070707] flex flex-col items-center justify-center transition-opacity duration-1000 ${isUnlocking ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
      <div className="text-center max-w-md px-6">
        <Lock className="w-6 h-6 mx-auto mb-8 text-[#C9963A] opacity-50" />
        <h1 className="text-2xl md:text-3xl font-serif text-[#F7F3ED] mb-8 leading-relaxed tracking-wide">
          L'accès au réseau se mérite.<br/>
          <span className="text-[#C9963A] italic">Êtes-vous prêt à laisser le hasard faire les choses ?</span>
        </h1>
        <button 
          onClick={handleUnlock}
          className="interactive-element group relative inline-flex items-center justify-center px-8 py-4 text-sm uppercase tracking-[0.2em] text-[#070707] bg-[#C9963A] overflow-hidden transition-all hover:scale-105 duration-500"
        >
          <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
          <span className="relative">Briser la glace</span>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const { x, y, isHovering } = useMousePosition();
  const [revealedSecret, setRevealedSecret] = useState(false);

  // Bloquer le scroll tant qu'on n'est pas entré
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [hasEntered]);

  return (
    <div className="bg-[#070707] text-[#F7F3ED] min-h-screen selection:bg-[#C9963A] selection:text-[#070707] cursor-none overflow-x-hidden">
      <style dangerouslySetInnerHTML={{__html: `
        html { scroll-behavior: smooth; }
        body { cursor: none; }
        .font-serif { font-family: 'Georgia', serif; }
        .font-sans { font-family: 'Arial', Helvetica, sans-serif; }
        
        /* Masque pour l'effet lampe torche */
        .spotlight-mask {
          mask-image: radial-gradient(circle 300px at var(--mouse-x) var(--mouse-y), black 0%, transparent 100%);
          -webkit-mask-image: radial-gradient(circle 300px at var(--mouse-x) var(--mouse-y), black 0%, transparent 100%);
        }
        
        .blur-reveal { filter: blur(8px); transition: filter 0.5s ease; }
        .blur-reveal:hover { filter: blur(0px); }
        
        /* Cacher la scrollbar pour une immersion totale */
        ::-webkit-scrollbar { width: 0px; background: transparent; }
      `}} />

      {!hasEntered && <TheGate onEnter={() => setHasEntered(true)} />}
      
      <FilmGrain />
      <CustomCursor x={x} y={y} isHovering={isHovering} />

      {}
      <nav className={`fixed top-0 w-full z-40 p-8 transition-opacity duration-1000 delay-1000 ${hasEntered ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="text-sm font-serif tracking-[0.3em] uppercase">Le Cercle</div>
          <div className="text-[10px] font-sans tracking-[0.2em] text-[#C9963A] uppercase flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#C9963A] animate-pulse"></span>
            Abidjan
          </div>
        </div>
      </nav>

      {}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* L'image de fond réagit très légèrement à la souris */}
        <div 
          className="absolute inset-0 z-0 transition-transform duration-1000 ease-out scale-110"
          style={{ transform: `translate(${(x - window.innerWidth/2) * -0.02}px, ${(y - window.innerHeight/2) * -0.02}px) scale(1.05)` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-[#070707]/60 via-[#070707]/80 to-[#070707] z-10"></div>
          <img 
            src="https://images.unsplash.com/photo-1544148103-0773bf10d330?auto=format&fit=crop&q=80&w=2000" 
            alt="Table d'exception" 
            className="w-full h-full object-cover grayscale-[50%] opacity-40 mix-blend-luminosity"
          />
        </div>

        <div className="relative z-10 text-center w-full max-w-5xl mx-auto px-6"
             style={{ '--mouse-x': `${x}px`, '--mouse-y': `${y}px` }}>
          <h1 className="text-6xl md:text-[8rem] font-serif tracking-tighter leading-none mb-6 spotlight-mask opacity-90">
            LE CERCLE
          </h1>
          <p className="text-xl md:text-2xl font-serif text-[#C9963A] italic max-w-2xl mx-auto opacity-0 animate-[fadeIn_2s_ease-out_2s_forwards]">
            "Le vrai capital, c'est les gens que tu connais."
          </p>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-0 animate-[fadeIn_1s_ease-out_3s_forwards]">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F7F3ED]/40 mb-4 writing-vertical-rl">Descendre</span>
          <div className="w-px h-16 bg-gradient-to-b from-[#C9963A] to-transparent"></div>
        </div>
      </section>

      {}
      <section className="py-40 px-6 relative bg-[#070707]" 
               onMouseMove={(e) => {
                 const rect = e.currentTarget.getBoundingClientRect();
                 e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
                 e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
               }}>
        <div className="max-w-4xl mx-auto relative">
          {/* Texte fantôme (sombre) */}
          <div className="text-4xl md:text-6xl font-serif leading-tight text-[#1a1a1a] select-none absolute inset-0 z-0">
            Le club professionnel que les grandes écoles n'ont pas su créer pour tout le monde. Sans arrogance, mais radicalement exclusif.
          </div>
          
          {/* Texte révélé par la souris */}
          <div className="text-4xl md:text-6xl font-serif leading-tight text-[#F7F3ED] spotlight-mask relative z-10 pointer-events-none">
            Le club professionnel que les grandes écoles n'ont pas su créer pour tout le monde. <span className="text-[#C9963A]">Sans arrogance, mais radicalement exclusif.</span>
          </div>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-12 text-[#F7F3ED]/60 font-sans text-lg">
            <p>
              Le Cercle s'adresse à ceux qui ont du talent, de l'ambition, et <strong className="text-[#F7F3ED]">aucun réseau hérité</strong>.
            </p>
            <p>
              Ici, pas de badges nominatifs. Pas de discours corporate. Juste une table, du vin, et des esprits brillants qui auraient dû se rencontrer plus tôt.
            </p>
          </div>
        </div>
      </section>

      {}
      <section className="py-32 border-y border-[#C9963A]/10 bg-[#0A0A0A] relative overflow-hidden">
        {/* Grand chiffre en arrière-plan */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30rem] font-serif text-[#111] font-bold z-0 pointer-events-none select-none">
          20
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row gap-16 md:gap-32">
          <div className="flex-1">
            <h2 className="text-3xl md:text-5xl font-serif mb-12">
              L'Anatomie d'une <br/><span className="text-[#C9963A] italic">Table</span>
            </h2>
            <div className="space-y-8">
              <div className="group border-b border-[#F7F3ED]/10 pb-6">
                <div className="text-[10px] text-[#C9963A] tracking-[0.2em] mb-2 uppercase">Règle 01</div>
                <div className="text-xl font-serif group-hover:text-[#C9963A] transition-colors">Vingt convives. Pas un de plus.</div>
              </div>
              <div className="group border-b border-[#F7F3ED]/10 pb-6">
                <div className="text-[10px] text-[#C9963A] tracking-[0.2em] mb-2 uppercase">Règle 02</div>
                <div className="text-xl font-serif group-hover:text-[#C9963A] transition-colors">3 services gastronomiques pour prendre le temps.</div>
              </div>
              <div className="group border-b border-[#F7F3ED]/10 pb-6">
                <div className="text-[10px] text-[#C9963A] tracking-[0.2em] mb-2 uppercase">Règle 03</div>
                <div className="text-xl font-serif group-hover:text-[#C9963A] transition-colors">Les téléphones restent dans les poches.</div>
              </div>
            </div>
          </div>

          <div className="flex-1 relative group interactive-element cursor-pointer" onClick={() => setRevealedSecret(!revealedSecret)}>
             <img 
               src="https://images.unsplash.com/photo-1559329007-40df8a9345d8?auto=format&fit=crop&q=80&w=1000" 
               alt="Secret meeting"
               className={`w-full h-[500px] object-cover transition-all duration-700 ${revealedSecret ? 'grayscale-0 filter-none' : 'grayscale-[80%] blur-sm brightness-50'}`}
             />
             {!revealedSecret && (
               <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-6 bg-black/40">
                 <EyeOff className="w-8 h-8 text-[#C9963A] mb-4" />
                 <p className="font-serif italic text-xl">Cliquez pour révéler l'expérience</p>
                 <p className="text-xs uppercase tracking-widest text-[#F7F3ED]/50 mt-4">Confidentiel</p>
               </div>
             )}
          </div>
        </div>
      </section>

      {}
      <section className="py-40 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C9963A] mb-8">Ceux qui se sont déjà assis</p>
          <div className="flex flex-col gap-6 font-serif text-2xl md:text-4xl text-[#F7F3ED]/40">
            <div className="hover:text-[#F7F3ED] transition-colors duration-300">
              Directrice Marketing, <span className="blur-sm hover:blur-none transition-all duration-300 bg-white/10 px-2 rounded">Groupe Orange</span>
            </div>
            <div className="hover:text-[#F7F3ED] transition-colors duration-300">
              Fondateur Fintech, <span className="blur-sm hover:blur-none transition-all duration-300 bg-white/10 px-2 rounded">Série A (2M$)</span>
            </div>
            <div className="hover:text-[#F7F3ED] transition-colors duration-300">
              Partner, <span className="blur-sm hover:blur-none transition-all duration-300 bg-white/10 px-2 rounded">Fonds d'investissement</span>
            </div>
          </div>
          <p className="mt-12 text-sm font-sans text-[#F7F3ED]/30 italic">
            *Noms masqués par respect de la confidentialité de nos convives.
          </p>
        </div>
      </section>

      {}
      <section className="py-32 px-6 bg-[#0E0E0E]">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end border-b-2 border-[#111] pb-8 mb-16">
            <h2 className="text-5xl md:text-7xl font-serif">Le Calendrier</h2>
            <div className="text-right mt-6 md:mt-0">
              <p className="text-[#C9963A] uppercase tracking-[0.2em] text-xs font-bold">Sélection stricte</p>
              <p className="text-[#F7F3ED]/50 text-sm mt-1">Ticket : 100€ / Personne</p>
            </div>
          </div>

          <div className="space-y-4">
            {/* Événement Complet (Générateur de FOMO ultime) */}
            <div className="group relative flex flex-col md:flex-row justify-between items-start md:items-center p-8 border border-[#222] bg-[#0A0A0A] overflow-hidden">
              <div className="absolute inset-0 bg-[#C9963A] opacity-0 group-hover:opacity-[0.02] transition-opacity"></div>
              <div className="relative z-10 mb-6 md:mb-0 opacity-40">
                <div className="flex items-center gap-4 mb-2">
                  <p className="text-xs font-sans uppercase tracking-[0.2em]">28 Octobre</p>
                  <span className="px-2 py-1 bg-red-900/30 text-red-500 text-[10px] uppercase tracking-widest border border-red-900/50">Sold Out</span>
                </div>
                <h3 className="text-3xl font-serif line-through decoration-red-900/50">Finance & Fintech</h3>
              </div>
              <div className="relative z-10 flex flex-col items-end">
                <span className="text-[#F7F3ED]/30 text-sm italic font-serif">Table fermée.</span>
              </div>
            </div>

            {/* Événement Très Demandé (Urgence) */}
            <div className="interactive-element group relative flex flex-col md:flex-row justify-between items-start md:items-center p-8 border border-[#C9963A]/30 bg-[#070707] hover:bg-[#111] transition-all duration-500 overflow-hidden cursor-pointer">
              {/* Image d'ambiance qui apparait au survol en arrière plan */}
               <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-20 transition-opacity duration-700">
                  <img src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover grayscale" alt="bg"/>
               </div>
               
              <div className="relative z-10 mb-6 md:mb-0">
                <div className="flex items-center gap-4 mb-2">
                  <p className="text-xs font-sans uppercase tracking-[0.2em] text-[#C9963A]">15 Novembre</p>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9963A] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9963A]"></span>
                  </span>
                </div>
                <h3 className="text-3xl md:text-4xl font-serif text-white group-hover:text-[#C9963A] transition-colors">Marketing & Création</h3>
                <p className="text-[#C9963A] text-sm mt-3 font-sans font-bold flex items-center gap-2">
                  Il ne reste que 3 places.
                </p>
              </div>
              <button className="relative z-10 flex items-center justify-center px-8 py-4 bg-[#C9963A] text-[#070707] text-xs uppercase tracking-widest font-bold group-hover:bg-[#F7F3ED] transition-colors">
                Soumettre sa candidature <ChevronRight size={16} className="ml-2" />
              </button>
            </div>

            {/* Événement Futur */}
            <div className="interactive-element group relative flex flex-col md:flex-row justify-between items-start md:items-center p-8 border border-[#222] bg-[#0A0A0A] hover:border-[#C9963A]/50 transition-all duration-500 cursor-pointer">
              <div className="relative z-10 mb-6 md:mb-0">
                <p className="text-xs font-sans uppercase tracking-[0.2em] text-[#F7F3ED]/50 mb-2">02 Décembre</p>
                <h3 className="text-3xl font-serif text-[#F7F3ED]/80">Tech & Innovation</h3>
              </div>
              <button className="relative z-10 flex items-center text-xs uppercase tracking-widest text-[#F7F3ED]/50 group-hover:text-[#C9963A] transition-colors">
                Rejoindre la liste d'attente <ArrowRight size={16} className="ml-2 transition-transform group-hover:translate-x-2" />
              </button>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-[#F7F3ED]/40 text-sm font-sans max-w-2xl mx-auto leading-relaxed">
              *L'inscription ne garantit pas la participation. Chaque profil est étudié pour garantir l'alchimie de la table. Si vous n'êtes pas retenu pour cette édition, vous restez prioritaire sur la prochaine.
            </p>
          </div>
        </div>
      </section>

      {}
      <footer className="bg-black py-24 px-6 text-center border-t border-[#111]">
        <h2 className="text-3xl font-serif tracking-[0.3em] mb-4 text-[#222] select-none">
          LE CERCLE
        </h2>
        <p className="text-[#C9963A] text-[10px] uppercase tracking-widest mb-16">
          Document Confidentiel — Abidjan
        </p>
        
        <div className="flex justify-center items-center gap-12 text-xs uppercase tracking-widest text-[#F7F3ED]/30 mb-16">
          <a href="#" className="interactive-element hover:text-[#C9963A] transition-colors">Instagram</a>
          <a href="#" className="interactive-element hover:text-[#C9963A] transition-colors">LinkedIn</a>
          <a href="#" className="interactive-element hover:text-[#C9963A] transition-colors">Conciergerie</a>
        </div>
        
        <p className="text-[10px] text-[#F7F3ED]/20 font-sans uppercase tracking-widest">
          © {new Date().getFullYear()} Le Cercle.
        </p>
      </footer>
    </div>
  );
}