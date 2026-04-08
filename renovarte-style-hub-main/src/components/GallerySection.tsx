import hairCurls from "@/assets/hair-curls.png";
import hairBlonde from "@/assets/hair-blonde.png";
import hairBalayage from "@/assets/hair-balayage.png";
import barberFade from "@/assets/barber-fade.png";
import nailsFrench from "@/assets/nails-french.png";
import nailsPink from "@/assets/nails-pink.png";
import salonWide from "@/assets/salon-wide.png";
import brandCard from "@/assets/brand-card.png";

const images = [
  { src: hairCurls, alt: "Ondas elegantes", category: "Cortes", className: "md:col-span-1 md:row-span-2" },
  { src: barberFade, alt: "Degradado moderno", category: "Barbería", className: "md:col-span-1" },
  { src: hairBlonde, alt: "Rubio platinado", category: "Color", className: "md:col-span-1" },
  { src: hairBalayage, alt: "Balayage dorado", category: "Color", className: "md:col-span-1" },
  { src: nailsFrench, alt: "Manicure francesa", category: "Estética", className: "md:col-span-1" },
  { src: nailsPink, alt: "Nail art rosa", category: "Estética", className: "md:col-span-1" },
  { src: salonWide, alt: "Nuestro salón", category: "Salón", className: "md:col-span-2" },
  { src: brandCard, alt: "Marca Renovarte", category: "Marca", className: "md:col-span-1" },
];

const GallerySection = () => {
  return (
    <section id="galeria" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 section-fade">
          <p className="text-primary font-body text-sm font-semibold tracking-[0.3em] uppercase mb-4">Nuestro trabajo</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">Galería</h2>
          <div className="gold-divider mt-6" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px] md:auto-rows-[260px]">
          {images.map((img, i) => (
            <div
              key={i}
              className={`gallery-item section-fade ${img.className}`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
