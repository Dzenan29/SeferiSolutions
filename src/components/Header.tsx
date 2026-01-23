import { useState, useEffect } from "react";
import logo from "@/assets/seferiLogo.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between md:justify-between">
          {/* LOGO — centered on mobile, left on desktop */}
          <button
            onClick={() => scrollToSection("home")}
            className="
              group 
              flex 
              justify-center 
              md:justify-start 
              w-full md:w-auto
            "
          >
            <img
              src={logo}
              alt="SEFERI Solutions logo"
              className="
                h-16 w-16
                object-contain 
                transition-transform duration-300 
                group-hover:scale-110
              "
            />
          </button>

          {/* NAVIGATION — hidden on mobile */}
          <ul className="hidden md:flex items-center gap-10">
            {[
              { id: "home", label: "Home" },
              { id: "chi-siamo", label: "Chi siamo" },
              { id: "servizi", label: "Servizi" },
              { id: "progetti", label: "Progetti" },
              { id: "contatti", label: "Contatti" },
            ].map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className="relative text-sm uppercase tracking-[0.18em] text-gray-300 font-semibold transition-all duration-300 hover:text-gold group"
                >
                  {item.label}

                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-yellow-200 via-gold to-yellow-600 transition-all duration-300 group-hover:w-full"></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
