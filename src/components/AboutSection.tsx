import { motion } from "framer-motion";
import { Award, Users, Clock } from "lucide-react";
import ownerImg from "@/assets/owner.jpg";

const stats = [
  { icon: Award, label: "Certified Trainers", value: "5+" },
  { icon: Users, label: "Happy Members", value: "500+" },
  { icon: Clock, label: "Years Active", value: "8+" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden glow-border">
              <img src={ownerImg} alt="Iron Hub Gym Owner" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-2">
              Meet the Force Behind
            </h2>
            <h3 className="font-heading text-2xl md:text-4xl text-gradient font-bold mb-6">Iron Hub</h3>
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-8">
              Dedicated to transforming lives in Ballari through discipline and iron. With over 8 years of experience
              in fitness training and gym management, our founder built Iron Hub to be the ultimate training destination
              — where beginners and seasoned athletes alike push past their limits every single day.
            </p>

            <div className="grid grid-cols-3 gap-4">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass-card rounded-xl p-4 text-center">
                  <Icon className="mx-auto mb-2 text-primary" size={24} />
                  <p className="font-heading text-2xl font-bold text-foreground">{value}</p>
                  <p className="text-xs text-muted-foreground font-body mt-1">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
