import heroImg from "@/assets/hero-soffit.jpg";
import { ArrowDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="top" className="relative min-h-screen flex items-end overflow-hidden">
      <img
        src={heroImg}
        alt="Čerstvě natřené dřevěné podbití střechy rodinného domu"
        width={1920}
        height={1080}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />

      <div className="container relative z-10 pb-24 pt-40 md:pb-32">
        <div className="max-w-3xl animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold-soft text-xs font-medium tracking-wider uppercase mb-6 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Řemeslo s péčí o detail
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground leading-[1.05] text-balance mb-6">
            Dřevo, které <span className="text-accent italic font-medium">vydrží</span> roky.
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/80 max-w-xl mb-10 leading-relaxed">
            Profesionální nátěry podbití střech, plotů, pergol a všeho dřevěného okolo vašeho domu. Kvalitní materiály, čistá práce, dlouhá životnost.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#kontakt"
              className="px-7 py-4 rounded-full bg-gradient-gold text-accent-foreground font-semibold shadow-gold hover:scale-[1.02] transition-smooth"
            >
              Nezávazná kalkulace
            </a>
            <a
              href="#galerie"
              className="px-7 py-4 rounded-full border border-primary-foreground/30 text-primary-foreground font-medium hover:bg-primary-foreground/10 transition-smooth"
            >
              Naše práce
            </a>
          </div>
        </div>

        <a
          href="#o-nas"
          className="hidden md:flex absolute bottom-10 right-8 items-center gap-3 text-primary-foreground/70 hover:text-accent transition-smooth"
        >
          <span className="text-xs uppercase tracking-widest">Posunout</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
};

export default Hero;
