import { Award, Clock, Leaf, ShieldCheck } from "lucide-react";

const stats = [
  { value: "12+", label: "Let zkušeností" },
  { value: "350+", label: "Dokončených zakázek" },
  { value: "100%", label: "Spokojených zákazníků" },
];

const features = [
  { icon: Award, title: "Pečlivé řemeslo", text: "Každý nátěr provádíme s důrazem na detail a dlouhou životnost." },
  { icon: Leaf, title: "Kvalitní materiály", text: "Pracujeme s renomovanými značkami laků a olejů odolných vůči UV i vlhkosti." },
  { icon: ShieldCheck, title: "Záruka kvality", text: "Na svou práci poskytujeme záruku a pravidelný servis." },
  { icon: Clock, title: "Dochvilnost", text: "Termíny dodržujeme do puntíku. Vaše dřevo bude hotové včas." },
];

const About = () => {
  return (
    <section id="o-nas" className="py-24 md:py-32 bg-gradient-section">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          <div>
            <span className="text-xs font-medium tracking-widest uppercase text-accent">Kdo jsme</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 mb-6 text-balance leading-[1.1]">
              Řemeslníci s vášní pro dřevo.
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Už přes deset let se věnujeme tomu, co nás baví — pečujeme o dřevěné prvky kolem rodinných domů. Od podbití střech přes ploty až po pergoly a zahradní altány.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              Věříme, že kvalitní nátěr není jen estetika, ale ochrana. Proto používáme pouze prověřené materiály a každou práci děláme tak, jako by byla u nás doma.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl md:text-4xl font-bold text-primary">{s.value}</div>
                  <div className="text-xs md:text-sm text-muted-foreground mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {features.map((f, i) => (
              <div
                key={f.title}
                className="group p-7 rounded-2xl bg-card border border-border hover:border-accent/40 hover:shadow-elegant transition-smooth"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="h-12 w-12 rounded-xl bg-primary/5 group-hover:bg-accent/15 flex items-center justify-center mb-5 transition-smooth">
                  <f.icon className="text-primary group-hover:text-accent transition-smooth" size={22} />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground mb-2">{f.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
