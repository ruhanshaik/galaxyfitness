import { Phone, Mail, MapPin } from "lucide-react";

const FooterSection = () => {
  return (
    <footer id="contact" className="section-padding bg-secondary/30 border-t border-border">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div>
            <h3 className="font-heading text-2xl font-bold text-foreground mb-4">
              IRON <span className="text-gradient">HUB</span>
            </h3>
            <div className="space-y-3 font-body text-sm text-muted-foreground">
              <a href="tel:+919876543210" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone size={16} className="text-primary" /> +91 98765 43210
              </a>
              <a href="mailto:info@ironhubgym.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail size={16} className="text-primary" /> info@ironhubgym.com
              </a>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="text-primary mt-0.5 shrink-0" />
                <span>Iron Hub Gym, Near Bus Stand, Ballari, Karnataka 583101</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-lg font-bold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2 font-body text-sm">
              {["Home", "About", "Gallery", "Plans"].map((l) => (
                <a
                  key={l}
                  href={`#${l.toLowerCase()}`}
                  className="block text-muted-foreground hover:text-primary transition-colors"
                >
                  {l}
                </a>
              ))}
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="block text-muted-foreground hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>

          {/* Map */}
          <div>
            <h4 className="font-heading text-lg font-bold text-foreground mb-4">Find Us</h4>
            <div className="rounded-xl overflow-hidden aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3853.857!2d76.9234!3d15.1394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDA4JzIxLjgiTiA3NsKwNTUnMjQuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Iron Hub Gym Location"
              />
            </div>
          </div>
        </div>

        {/* Socials & Copyright */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-muted-foreground text-xs font-body">
            © 2026 Iron Hub Gym. All rights reserved.
          </p>
          <div className="flex gap-4">
            {["Instagram", "Facebook", "WhatsApp"].map((s) => (
              <a key={s} href="#" className="text-muted-foreground hover:text-primary text-sm font-body transition-colors">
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
