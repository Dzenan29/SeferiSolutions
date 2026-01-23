import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import logo from "@/assets/seferiLogo.png";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* --- BACKGROUND LOGO (metallic feel, no glow) --- */}
      <div
        className="
    absolute inset-0 opacity-30 
    bg-center bg-no-repeat
    md:bg-[length:60%]          /* Desktop */
    bg-[length:180%]            /* Mobile */
  "
        style={{
          backgroundImage: `url(${logo})`,
          filter: `brightness(1.15) contrast(1.25) saturate(1.2) blur(6px)`,
        }}
      />

      {/* --- FOREGROUND CONTENT --- */}
      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Title: SEFERI metallic gold, Solutions white */}
          <h1 className="flex flex-col items-center justify-center font-cinzel tracking-tight">
            {/* SEFERI in metallic gold */}
            <span className="metallic-gold text-6xl md:text-7xl font-bold">
              SEFERI
            </span>

            {/* Solutions – slightly larger, centered, slightly inclined */}
            <span
              className="
      text-foreground 
      text-2xl md:text-3xl 
      mt-2 
      font-light 
      inline-block 
      origin-left 
      italic
    "
              style={{ transform: "skewX(-8deg)" }}
            >
              Solutions
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Costruzioni e ristrutturazioni di qualità, con cura per ogni
            dettaglio.
          </p>

          {/* --- BUTTONS (metallic gold like header) --- */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            {/* Primary button */}
            <Button
              onClick={() => scrollToSection("contatti")}
              size="lg"
              className="bg-gradient-to-r from-yellow-200 via-gold to-yellow-600 text-black font-semibold px-8 py-6 text-lg shadow-md hover:brightness-110 transition-all"
            >
              Richiedi un preventivo
            </Button>

            {/* Outline / secondary button */}
            <Button
              variant="outline"
              size="lg"
              className="border-gold text-gold hover:bg-gradient-to-r hover:from-yellow-200 hover:via-gold hover:to-yellow-600 hover:text-black px-8 py-6 text-lg transition-all"
              asChild
            >
              <a href="tel:+393534378639">
                <Phone className="mr-2 h-5 w-5" />
                Chiama ora
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* --- BOTTOM GOLD LINE --- */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
    </section>
  );
};

export default Hero;
