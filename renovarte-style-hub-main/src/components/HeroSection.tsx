import heroImg from "@/assets/hair-balayage.png";
import { Star, MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/56948661025?text=Hola%2C%20quiero%20agendar%20una%20hora%20en%20Renovarte";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Renovarte salon" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-full px-5 py-2 mb-8 animate-fade-up">
          <Star className="w-4 h-4 text-primary fill-primary" />
          <span className="text-sm font-body text-primary font-medium">4.4/5 en más de 130 reseñas</span>
        </div>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-foreground leading-tight mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Renueva tu <span className="text-primary italic">estilo</span>
          <br />en un solo lugar
        </h1>

        <p className="font-body text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          Peluquería, barbería y estética en San Miguel. Tu look, nuestra pasión.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center gap-3 text-lg">
            <MessageCircle className="w-5 h-5" />
            Reservar por WhatsApp
          </a>
          <a href="#servicios" className="btn-outline-gold inline-flex items-center gap-2 text-lg">
            Ver servicios
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-primary/40 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-fade-up" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
