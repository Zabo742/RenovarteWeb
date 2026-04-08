import { Scissors, SprayCan, Sparkles } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/56948661025?text=Hola%2C%20quiero%20consultar%20precios%20y%20reservar%20una%20hora%20en%20Renovarte";

const services = [
  {
    icon: Scissors,
    title: "Peluquería",
    items: ["Cortes mujer y hombre", "Balayage y coloración", "Alisados", "Tratamientos capilares", "Peinados"],
  },
  {
    icon: SprayCan,
    title: "Barbería",
    items: ["Cortes clásicos y modernos", "Degradados (fades)", "Perfilado de barba", "Packs corte + barba"],
  },
  {
    icon: Sparkles,
    title: "Estética",
    items: ["Manicure", "Pedicure", "Depilación", "Pestañas"],
  },
];

const ServicesSection = () => {
  return (
    <section id="servicios" className="py-24 bg-surface">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 section-fade">
          <p className="text-primary font-body text-sm font-semibold tracking-[0.3em] uppercase mb-4">Nuestros servicios</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Expertos en imagen y cuidado personal
          </h2>
          <div className="gold-divider mt-6" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {services.map((service, i) => (
            <div key={service.title} className="card-service section-fade" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <service.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-4">{service.title}</h3>
              <ul className="space-y-3">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-muted-foreground font-body">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center section-fade">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center gap-2 text-lg">
            Consulta precios y reserva tu hora
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
