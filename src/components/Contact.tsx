import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, Mail } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Per favore compila tutti i campi obbligatori");
      return;
    }

    // In a real app, this would send to a backend
    console.log("Form submitted:", formData);
    toast.success("Richiesta inviata con successo! Ti contatteremo presto.");
    
    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <section id="contatti" className="py-24">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gold mb-4 text-center">
            Contatti
          </h2>
          <p className="text-muted-foreground text-center mb-16 text-lg">
            Richiedi un preventivo gratuito o contattaci per maggiori informazioni
          </p>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-foreground mb-6">
                  Informazioni di contatto
                </h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
                    <Phone className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-muted-foreground text-sm mb-2">Telefono / WhatsApp</p>
                      <a 
                        href="tel:+393534378639" 
                        className="text-foreground hover:text-gold transition-colors block font-medium"
                      >
                        +39 353 437 8639
                      </a>
                      <a 
                        href="tel:+393534748282" 
                        className="text-foreground hover:text-gold transition-colors block font-medium"
                      >
                        +39 353 474 8282
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
                    <Mail className="h-6 w-6 text-gold flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-muted-foreground text-sm mb-2">Email</p>
                      <a 
                        href="mailto:sefericostruzione@gmail.com" 
                        className="text-foreground hover:text-gold transition-colors block font-medium"
                      >
                        sefericostruzione@gmail.com
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Input
                  placeholder="Nome e cognome *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-card border-border focus:border-gold"
                  required
                />
              </div>

              <div>
                <Input
                  type="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-card border-border focus:border-gold"
                  required
                />
              </div>

              <div>
                <Input
                  type="tel"
                  placeholder="Telefono"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="bg-card border-border focus:border-gold"
                />
              </div>

              <div>
                <Textarea
                  placeholder="Messaggio *"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-card border-border focus:border-gold min-h-[150px]"
                  required
                />
              </div>

              <Button 
                type="submit"
                className="w-full bg-gold hover:bg-gold-light text-primary-foreground font-semibold py-6"
                size="lg"
              >
                Invia richiesta
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
