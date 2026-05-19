import { Mail, MapPin, Phone, Loader2, CheckCircle } from "lucide-react";
import { useForm } from "@formspree/react";

const Contact = () => {
  return (
    <section id="kontakt" className="py-24 md:py-32 bg-gradient-section">
      <div className="container">
        <div className="rounded-3xl bg-primary text-primary-foreground p-10 md:p-16 lg:p-20 shadow-elegant relative overflow-hidden">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-primary-glow/40 blur-3xl pointer-events-none" />

          <div className="relative grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <span className="text-xs font-medium tracking-widest uppercase text-accent">Kontakt</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6 text-balance leading-[1.1]">
                Pojďme oživit vaše dřevo.
              </h2>
              <p className="text-primary-foreground/75 text-lg leading-relaxed mb-10 max-w-md">
                Působíme především ve Zlíně a Zlínském kraji. Ozvěte se nám pro nezávaznou kalkulaci — rádi se za vámi přijedeme podívat a doporučíme nejlepší řešení.
              </p>

              <div className="space-y-5">
                <a href="tel:+420733437117" className="flex items-center gap-4 group">
                  <span className="h-12 w-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-smooth">
                    <Phone size={18} />
                  </span>
                  <div>
                    <div className="text-xs text-primary-foreground/60 uppercase tracking-widest">Telefon</div>
                    <div className="font-display text-lg font-semibold">+420 733 437 117</div>
                  </div>
                </a>
                <a href="mailto:petr.vyoral@email.cz" className="flex items-center gap-4 group">
                  <span className="h-12 w-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-smooth">
                    <Mail size={18} />
                  </span>
                  <div>
                    <div className="text-xs text-primary-foreground/60 uppercase tracking-widest">Email</div>
                    <div className="font-display text-lg font-semibold">petr.vyoral@email.cz</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <span className="h-12 w-12 rounded-xl bg-primary-foreground/10 flex items-center justify-center">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <div className="text-xs text-primary-foreground/60 uppercase tracking-widest">Působnost</div>
                    <div className="font-display text-lg font-semibold">Zlín a Zlínský kraj</div>
                  </div>
                </div>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "mailto:petr.vyoral@email.cz";
              }}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 space-y-5"
            >
              <div>
                <label className="text-xs uppercase tracking-widest text-primary-foreground/70 mb-2 block">Jméno</label>
                <input
                  required
                  type="text"
                  className="w-full bg-transparent border-b border-primary-foreground/30 focus:border-accent outline-none py-3 text-primary-foreground placeholder:text-primary-foreground/40 transition-smooth"
                  placeholder="Vaše jméno"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-primary-foreground/70 mb-2 block">Telefon nebo e-mail</label>
                <input
                  required
                  type="text"
                  className="w-full bg-transparent border-b border-primary-foreground/30 focus:border-accent outline-none py-3 text-primary-foreground placeholder:text-primary-foreground/40 transition-smooth"
                  placeholder="Jak vás máme kontaktovat?"
                />
              </div>
              <div>
                <label className="text-xs uppercase tracking-widest text-primary-foreground/70 mb-2 block">Zpráva</label>
                <textarea
                  rows={3}
                  className="w-full bg-transparent border-b border-primary-foreground/30 focus:border-accent outline-none py-3 text-primary-foreground placeholder:text-primary-foreground/40 transition-smooth resize-none"
                  placeholder="Co potřebujete natřít?"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-4 px-7 py-4 rounded-full bg-gradient-gold text-accent-foreground font-semibold shadow-gold hover:scale-[1.01] transition-smooth"
              >
                Odeslat poptávku
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-16 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div>© {new Date().getFullYear()} DřevoMistr — Nátěry dřeva s péčí.</div>
          <div>Vyrobeno s láskou ke dřevu.</div>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
