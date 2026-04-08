import { Star } from "lucide-react";

const reviews = [
  {
    name: "Carolina M.",
    text: "Excelente atención y resultados increíbles. El balayage quedó exactamente como lo pedí. Muy recomendable.",
    rating: 5,
  },
  {
    name: "Diego F.",
    text: "Gran trato y profesionalismo, especialmente con clientes con movilidad reducida. Se nota que les importa cada persona.",
    rating: 5,
  },
  {
    name: "Valentina R.",
    text: "Llevo años viniendo y nunca me han fallado. El ambiente es acogedor y siempre salgo feliz con mi corte.",
    rating: 4,
  },
  {
    name: "Andrés P.",
    text: "El mejor fade de San Miguel. Rápido, limpio y a buen precio. Los recomiendo totalmente.",
    rating: 5,
  },
];

const ReviewsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 section-fade">
          <p className="text-primary font-body text-sm font-semibold tracking-[0.3em] uppercase mb-4">Testimonios</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <div className="flex items-center justify-center gap-2 mt-6">
            {[1, 2, 3, 4].map((s) => (
              <Star key={s} className="w-6 h-6 text-primary fill-primary" />
            ))}
            <Star className="w-6 h-6 text-primary fill-primary/50" />
            <span className="text-foreground font-body font-semibold ml-2">4.4</span>
            <span className="text-muted-foreground font-body text-sm">promedio en Google</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="card-service section-fade flex flex-col"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, s) => (
                  <Star key={s} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>
              <p className="text-muted-foreground font-body text-sm leading-relaxed flex-1 italic">
                "{review.text}"
              </p>
              <p className="text-foreground font-body font-semibold mt-4 text-sm">— {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
