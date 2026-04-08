import { MapPin, Phone, Mail, Clock } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contacto" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 section-fade">
          <p className="text-primary font-body text-sm font-semibold tracking-[0.3em] uppercase mb-4">Encuéntranos</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">Contacto y ubicación</h2>
          <div className="gold-divider mt-6" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="section-fade space-y-8">
            {[
              { icon: MapPin, label: "Dirección", value: "Fernando Lazcano 1496-A, San Miguel, Región Metropolitana, Chile" },
              { icon: Phone, label: "Teléfonos", value: "(2) 2262 1334 / (2) 3285 1645" },
              { icon: Mail, label: "Email", value: "salonrenovarte@gmail.com", href: "mailto:salonrenovarte@gmail.com" },
              { icon: Clock, label: "Horario", value: "Martes a Sábado: 11:00 – 20:00\nDomingo y Lunes: Cerrado" },
            ].map((item) => (
              <div key={item.label} className="flex gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-foreground font-body font-semibold mb-1">{item.label}</p>
                  {item.href ? (
                    <a href={item.href} className="text-muted-foreground font-body hover:text-primary transition-colors">
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-muted-foreground font-body whitespace-pre-line">{item.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="section-fade rounded-xl overflow-hidden h-[400px]" style={{ transitionDelay: "0.2s" }}>
            <iframe
              title="Ubicación Renovarte"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.5!2d-70.65!3d-33.49!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662c5a5a5a5a5a5%3A0x1234567890!2sFernando+Lazcano+1496%2C+San+Miguel%2C+Chile!5e0!3m2!1ses!2scl!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
