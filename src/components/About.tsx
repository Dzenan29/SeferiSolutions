import { CheckCircle } from "lucide-react";

const About = () => {
  const values = [
    "Rispetto delle tempistiche",
    "Materiali e finiture di alta qualità",
    "Massima trasparenza nei costi",
  ];

  return (
    <section id="chi-siamo" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-12 text-center">
            Chi siamo
          </h2>

          <div className="space-y-8">
            <p className="text-lg text-foreground leading-relaxed">
              SEFERI Solutions è un'azienda specializzata in costruzioni e
              ristrutturazioni che opera con passione e professionalità nel
              settore dell'edilizia. Con anni di esperienza nel campo, ci
              impegniamo a trasformare ogni progetto in un'opera di qualità
              superiore, curando ogni dettaglio dalla fase di progettazione alla
              consegna finale.
            </p>

            <p className="text-lg text-foreground leading-relaxed">
              La nostra filosofia si basa sulla qualità del lavoro, sulla
              puntualità e sulla trasparenza. Ogni cliente è unico e ogni
              progetto viene seguito con la massima attenzione per garantire
              risultati che superano le aspettative.
            </p>

            <div className="grid md:grid-cols-3 gap-6 pt-8">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-6 bg-card rounded-lg border border-border hover:border-gold transition-colors duration-300"
                >
                  <CheckCircle className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                  <p className="text-foreground font-medium">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
