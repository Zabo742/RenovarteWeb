import salonImg from "@/assets/salon-interior.png";
import storefrontImg from "@/assets/storefront.png";

const AboutSection = () => {
  return (
    <section id="nosotros" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="section-fade">
            <p className="text-primary font-body text-sm font-semibold tracking-[0.3em] uppercase mb-4">Sobre nosotros</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
              Más que un salón, <span className="text-primary italic">una experiencia</span>
            </h2>
            <div className="gold-divider !mx-0 mb-8" />
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
              En Renovarte combinamos experiencia, tendencias y un trato cercano para que cada visita sea especial. Nuestro equipo se actualiza constantemente para ofrecerte lo último en cortes, coloración y estética.
            </p>
            <p className="text-muted-foreground font-body text-lg leading-relaxed mb-8">
              Creemos en la atención inclusiva y personalizada. Cada cliente es único, y nos dedicamos a entender tu estilo para potenciar tu mejor versión.
            </p>
            <div className="grid grid-cols-3 gap-6">
              {[
                { value: "10+", label: "Años de experiencia" },
                { value: "130+", label: "Reseñas positivas" },
                { value: "100%", label: "Pasión por tu imagen" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-display text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-muted-foreground text-sm font-body mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="section-fade grid grid-cols-2 gap-4" style={{ transitionDelay: "0.2s" }}>
            <div className="rounded-xl overflow-hidden row-span-2">
              <img src={storefrontImg} alt="Fachada Renovarte" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden">
              <img src={salonImg} alt="Interior del salón" className="w-full h-full object-cover" />
            </div>
            <div className="rounded-xl overflow-hidden bg-primary/10 flex items-center justify-center p-6">
              <p className="font-display text-2xl text-primary text-center italic">"Tu look, nuestra pasión"</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
