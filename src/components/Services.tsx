const services = [
  { num: "01", title: "Podbití střech", desc: "Nátěry a renovace dřevěného podbití — ochrana proti vlhkosti, slunci i hmyzu." },
  { num: "02", title: "Dřevěné ploty", desc: "Lazury, oleje a krycí nátěry. Vrátíme plotu barvu i pevnost." },
  { num: "03", title: "Pergoly a altány", desc: "Kompletní renovace zahradních staveb včetně broušení a impregnace." },
  { num: "04", title: "Terasy a zábradlí", desc: "Speciální oleje na terasy odolné proti otěru a povětrnostním vlivům." },
  { num: "05", title: "Okenice a obklady", desc: "Restaurace okenic, dřevěných fasád a obkladů domů." },
  { num: "06", title: "Drobné stavby", desc: "Zahradní domky, kůlny, dětská hřiště — pečujeme o vše dřevěné." },
];

const Services = () => {
  return (
    <section id="sluzby" className="py-24 md:py-32 bg-primary text-primary-foreground">
      <div className="container">
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-medium tracking-widest uppercase text-accent">Co děláme</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-balance leading-[1.1]">
            Kompletní péče o dřevo kolem vašeho domu.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-primary-foreground/10 rounded-2xl overflow-hidden">
          {services.map((s) => (
            <div
              key={s.num}
              className="group p-8 md:p-10 bg-primary hover:bg-primary-glow transition-smooth cursor-default"
            >
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-accent font-display text-sm font-medium">{s.num}</span>
                <div className="h-px flex-1 bg-primary-foreground/15" />
              </div>
              <h3 className="font-display text-2xl font-semibold mb-3 group-hover:text-accent transition-smooth">
                {s.title}
              </h3>
              <p className="text-primary-foreground/70 leading-relaxed text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
