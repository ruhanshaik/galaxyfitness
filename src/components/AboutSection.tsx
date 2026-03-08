import { motion } from "framer-motion";
import { Award, Users, Clock, Dumbbell } from "lucide-react";
import ownerImg from "@/assets/owner.jpg";

const stats = [
  { icon: Award, label: "Certified Trainers", value: "5+" },
  { icon: Users, label: "Happy Members", value: "500+" },
  { icon: Clock, label: "Years Active", value: "8+" },
  { icon: Dumbbell, label: "Equipment", value: "100+" },
];

const AboutSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="section-heading">
            About <span className="text-gradient">Galaxy Fitness</span>
          </h2>
          <p className="section-subtext">
            Meet the force behind Ballari's most dedicated fitness community.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden glow-border">
              <img src={ownerImg} alt="Galaxy Fitness Club Owner" className="w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-heading text-2xl text-foreground">Founder & Head Coach</p>
                <p className="font-sub text-primary font-semibold text-sm uppercase tracking-wider">Galaxy Fitness Club</p>
              </div>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-muted-foreground font-body text-base md:text-lg leading-relaxed mb-8">
              Dedicated to transforming lives in Ballari through discipline and determination. With over 8 years of experience
              in fitness training and gym management, our founder built Galaxy Fitness Club to be the ultimate training destination
              — where beginners and seasoned athletes alike push past their limits every single day.
            </p>
            <p className="text-muted-foreground font-body text-base leading-relaxed mb-10">
              Located at Cowl Bazaar, we offer a world-class training environment with top-notch equipment,
              certified trainers, and a supportive community that keeps you motivated on your fitness journey.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass-card rounded-xl p-4 text-center">
                  <Icon className="mx-auto mb-2 text-primary" size={22} />
                  <p className="font-heading text-2xl text-foreground">{value}</p>
                  <p className="text-xs text-muted-foreground font-sub font-semibold mt-1 uppercase tracking-wider">{label}</p>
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