import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = `Hi! I'm ${formData.name}. ${formData.message}. Contact me at ${formData.phone}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(whatsappMsg)}`, "_blank");
  };

  return (
    <section id="contact" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="section-heading">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="section-subtext">
            Ready to start your fitness journey? Reach out to us today.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Contact Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              {
                icon: MapPin,
                title: "Visit Us",
                detail: "75/76, Cowl Bazaar, Ballari, Karnataka 583102",
              },
              {
                icon: Phone,
                title: "Call Us",
                detail: "+91 98765 43210",
                href: "tel:+919876543210",
              },
              {
                icon: Mail,
                title: "Email Us",
                detail: "info@galaxyfitnessclub.com",
                href: "mailto:info@galaxyfitnessclub.com",
              },
              {
                icon: Clock,
                title: "Working Hours",
                detail: "Mon–Sat: 5:00 AM – 10:00 PM | Sun: 6:00 AM – 12:00 PM",
              },
            ].map(({ icon: Icon, title, detail, href }) => (
              <div key={title} className="glass-card rounded-xl p-5 flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon size={20} className="text-primary" />
                </div>
                <div>
                  <p className="font-heading text-lg text-foreground">{title}</p>
                  {href ? (
                    <a href={href} className="text-muted-foreground font-body text-sm hover:text-primary transition-colors">
                      {detail}
                    </a>
                  ) : (
                    <p className="text-muted-foreground font-body text-sm">{detail}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Map */}
            <div className="rounded-xl overflow-hidden aspect-video">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3853.857!2d76.9234!3d15.1394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDA4JzIxLjgiTiA3NsKwNTUnMjQuMiJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Galaxy Fitness Club Location"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col">
              <h3 className="font-heading text-2xl text-foreground mb-2">Send Us a Message</h3>
              <p className="text-muted-foreground font-sub text-sm mb-6">
                Fill out the form and we'll get back to you via WhatsApp.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 flex-1 flex flex-col">
                <div>
                  <label className="text-xs text-muted-foreground font-sub uppercase tracking-wider font-semibold mb-1 block">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-xs text-muted-foreground font-sub uppercase tracking-wider font-semibold mb-1 block">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <div className="flex-1">
                  <label className="text-xs text-muted-foreground font-sub uppercase tracking-wider font-semibold mb-1 block">
                    Message
                  </label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full bg-muted/50 border border-border rounded-lg px-4 py-3 text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
                    placeholder="I'm interested in joining Galaxy Fitness Club..."
                  />
                </div>

                <Button variant="hero" size="lg" type="submit" className="w-full mt-auto">
                  <Send size={16} />
                  Send via WhatsApp
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;