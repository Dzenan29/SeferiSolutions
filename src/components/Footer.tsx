import logo from "@/assets/seferiLogo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* LOGO + TEXT */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="SEFERI Solutions logo"
              className="h-8 w-8 object-contain"
            />

            {/* TEXT LIKE HERO */}
            <div className="flex flex-col items-start leading-tight">
              <span className="text-gold font-semibold text-lg tracking-wider font-cinzel">
                SEFERI
              </span>

              {/* Solutions – same as hero */}
              <span
                className="
                  text-foreground 
                  text-sm 
                  font-light 
                  italic 
                  inline-block 
                  origin-left
                "
                style={{ transform: "skewX(-8deg)" }}
              >
                Solutions
              </span>
            </div>
          </div>

          {/* COPYRIGHT */}
          <p className="text-muted-foreground text-sm text-center">
            © {new Date().getFullYear()} SEFERI Solutions. Tutti i diritti
            riservati.
          </p>

          {/* CONTACT LINK */}
          <div className="flex gap-6 text-sm">
            <a
              href="tel:+393534378639"
              className="text-muted-foreground hover:text-gold transition-colors"
            >
              Contatti
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
