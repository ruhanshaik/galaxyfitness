import { Button } from "./ui/button";
import { motion } from "framer-motion";
import heroImg from "@/assets/hero-gym.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img src={heroImg} alt="Galaxy Fitness Club Interior" className="w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/85 via-background/60 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto text-center px-5 pt-20">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-sub text-primary text-lg md:text-xl font-semibold uppercase tracking-[0.3em] mb-4"
        >
          Welcome to
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] text-foreground"
        >
          GALAXY
          <br />
          <span className="text-gradient">FITNESS CLUB</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-base md:text-xl text-muted-foreground max-w-2xl mx-auto font-sub font-medium"
        >
          Ballari's Premier Strength & Fitness Destination.
          <br className="hidden sm:block" />
          Professional Equipment. Expert Trainers. Results Guaranteed.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button variant="hero" size="lg">
            Start Free Trial
          </Button>
          <Button variant="heroOutline" size="lg">
            View Plans
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;