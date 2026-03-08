import { Phone, Mail, MapPin } from "lucide-react";

const FooterSection = () => {
  return (
    <footer className="section-padding bg-card border-t border-border">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-3xl text-foreground mb-4">
              GALAXY <span className="text-gradient">FITNESS</span>
            </h3>
            <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">
              Ballari's premier fitness destination. Transforming lives through discipline, dedication, and iron.
            </p>
            <div className="space-y-2 font-body text-sm text-muted-foreground">
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={14} className="text-primary" /> +91 98765 43210
              </a>
              <a href="mailto:info@galaxyfitnessclub.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={14} className="text-primary" /> info@galaxyfitnessclub.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-primary mt-0.5 shrink-0" />
                <span>75/76, Cowl Bazaar, Ballari, Karnataka 583102</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-xl text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2 font-sub text-sm font-semibold">
              {["Home", "About", "Gallery", "Plans", "Contact"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  className="block text-muted-foreground hover:text-primary transition-colors uppercase tracking-wider"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>

          {/* Timings */}
          <div>
            <h4 className="font-heading text-xl text-foreground mb-4">Opening Hours</h4>
            <div className="space-y-2 font-body text-sm text-muted-foreground">
              <div className="flex justify-between">
                <span>Monday – Saturday</span>
                <span className="text-foreground font-semibold">5:00 AM – 10:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>Sunday</span>
                <span className="text-foreground font-semibold">6:00 AM – 12:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs font-body">
            © 2026 Galaxy Fitness Club. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Facebook", "WhatsApp"].map((s) => (
              <a key={s} href="#" className="text-muted-foreground hover:text-primary text-sm font-sub font-semibold transition-colors uppercase tracking-wider">
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSection;