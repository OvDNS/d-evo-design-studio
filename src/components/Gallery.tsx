import fence from "@/assets/gallery-fence.jpg";
import pergola from "@/assets/gallery-pergola.jpg";
import painting from "@/assets/gallery-painting.jpg";
import terrace from "@/assets/gallery-terrace.jpg";
import house from "@/assets/gallery-house.jpg";
import gazebo from "@/assets/gallery-gazebo.jpg";

const items = [
  { src: house, label: "Podbití střechy", tag: "Rodinný dům" },
  { src: fence, label: "Dřevěný plot", tag: "Renovace" },
  { src: pergola, label: "Pergola", tag: "Nový nátěr" },
  { src: terrace, label: "Terasa", tag: "Olej na dřevo" },
  { src: painting, label: "Pečlivá práce", tag: "Detail" },
  { src: gazebo, label: "Zahradní altán", tag: "Kompletní obnova" },
];

const Gallery = () => {
  return (
    <section id="galerie" className="py-24 md:py-32 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs font-medium tracking-widest uppercase text-accent">Galerie</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mt-4 text-balance leading-[1.1]">
              Naše práce mluví za nás.
            </h2>
          </div>
          <p className="text-muted-foreground md:max-w-sm">
            Výběr z realizací posledních měsíců. Každý projekt přistupujeme individuálně.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <figure
              key={i}
              className={`group relative overflow-hidden rounded-2xl bg-secondary shadow-soft hover:shadow-elegant transition-smooth ${
                i === 0 ? "lg:row-span-2 lg:col-span-2" : ""
              }`}
            >
              <div className={`overflow-hidden ${i === 0 ? "aspect-[16/12]" : "aspect-[4/5]"}`}>
                <img
                  src={it.src}
                  alt={it.label}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="h-full w-full object-cover group-hover:scale-105 transition-smooth duration-700"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
              <figcaption className="absolute bottom-0 inset-x-0 p-6 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-smooth">
                <span className="text-xs uppercase tracking-widest text-accent">{it.tag}</span>
                <div className="font-display text-xl font-semibold text-primary-foreground mt-1">
                  {it.label}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
