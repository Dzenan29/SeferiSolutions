import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";
import project4 from "@/assets/project-4.jpg";

const Projects = () => {
  const projects = [
    {
      image: project1,
      title: "Ristrutturazione appartamento di lusso",
      description: "Ristrutturazione completa con finiture di alta gamma"
    },
    {
      image: project2,
      title: "Costruzione villetta moderna",
      description: "Progetto e realizzazione di villa contemporanea"
    },
    {
      image: project3,
      title: "Locale commerciale premium",
      description: "Allestimento spazio retail di lusso"
    },
    {
      image: project4,
      title: "Edificio residenziale",
      description: "Costruzione di edificio residenziale moderno"
    }
  ];

  return (
    <section id="progetti" className="py-24 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4 text-center">
            Progetti
          </h2>
          <p className="text-muted-foreground text-center mb-16 text-lg">
            Alcuni dei nostri lavori completati con successo
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-lg border border-border hover:border-gold transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-6 bg-card">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
