import { MessageCircle } from "lucide-react";

const WHATSAPP_URL = "https://wa.me/56948661025?text=Hola%2C%20quiero%20agendar%20una%20hora%20en%20Renovarte";

const WhatsAppButton = () => {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 animate-pulse-gold"
      aria-label="Reservar por WhatsApp"
      style={{ boxShadow: "0 0 20px rgba(37, 211, 102, 0.4)" }}
    >
      <MessageCircle className="w-8 h-8 text-foreground" />
    </a>
  );
};

export default WhatsAppButton;
