import { Home, Hammer, Building2, Store, Wrench, Paintbrush } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Building2,
      title: "Nuove costruzioni",
      description: "Realizziamo edifici residenziali e commerciali chiavi in mano con materiali di prima qualità."
    },
    {
      icon: Hammer,
      title: "Ristrutturazioni complete",
      description: "Interventi completi di ristrutturazione per rinnovare e valorizzare il tuo immobile."
    },
    {
      icon: Home,
      title: "Appartamenti e ville",
      description: "Progetti personalizzati per appartamenti e ville con cura di ogni dettaglio."
    },
    {
      icon: Store,
      title: "Locali commerciali",
      description: "Ristrutturazione e allestimento di spazi commerciali funzionali ed eleganti."
    },
    {
      icon: Paintbrush,
      title: "Manutenzione e rifiniture",
      description: "Servizi di manutenzione ordinaria e straordinaria con finiture di pregio."
    },
    {
      icon: Wrench,
      title: "Impianti e sistemi",
      description: "Installazione e manutenzione di impianti elettrici, idraulici e di climatizzazione."
    }
  ];

  return (
    <section id="servizi" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4 text-center">
            Servizi
          </h2>
          <p className="text-muted-foreground text-center mb-16 text-lg">
            Soluzioni complete per ogni esigenza nel settore dell'edilizia
          </p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="group p-8 bg-card rounded-lg border border-border hover:border-gold transition-all duration-300 hover:transform hover:-translate-y-1"
                >
                  <Icon className="h-12 w-12 text-gold mb-6 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
