import { MessageCircle, Phone } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/56948661025?text=Hola%2C%20quiero%20agendar%20una%20hora%20en%20Renovarte";

const BookingSection = () => {
  return (
    <section id="reserva" className="py-24 bg-surface relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl mx-auto text-center section-fade">
          <p className="text-primary font-body text-sm font-semibold tracking-[0.3em] uppercase mb-4">Reserva fácil y rápida</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-6">
            Reserva tu hora en minutos
          </h2>
          <div className="gold-divider mt-4 mb-8" />
          <p className="text-muted-foreground font-body text-lg mb-10">
            Escríbenos por WhatsApp y agenda tu cita de forma rápida y sencilla. ¡Te esperamos!
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-3 text-xl mb-6 animate-pulse-gold"
          >
            <MessageCircle className="w-6 h-6" />
            Reservar por WhatsApp
          </a>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-8 text-muted-foreground font-body">
            <a href="tel:+56222621334" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              (2) 2262 1334
            </a>
            <a href="tel:+56232851645" className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              (2) 3285 1645
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;
