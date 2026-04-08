import { Instagram, Facebook, MessageCircle } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="py-12 bg-card border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div>
            <h3 className="font-display text-2xl font-bold text-foreground">
              <span className="text-primary">RENOVARTE</span>
            </h3>
            <p className="text-muted-foreground font-body text-sm mt-2">Salón de Belleza y Barbería</p>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground font-body text-sm">
              Mar – Sáb: 11:00 – 20:00
            </p>
            <p className="text-muted-foreground font-body text-sm">
              Dom – Lun: Cerrado
            </p>
          </div>

          <div className="flex gap-4 md:justify-end">
            <a
              href="https://www.instagram.com/renovarte_salon"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://www.facebook.com/people/Sal%C3%B3n-de-belleza-y-barber%C3%ADa-Renovarte"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/56948661025?text=Hola%2C%20quiero%20agendar%20una%20hora%20en%20Renovarte"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground font-body text-sm">
            © {new Date().getFullYear()} Renovarte. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;
