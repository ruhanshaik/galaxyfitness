import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  { name: "Ravi K.", text: "Best gym environment in Ballari! The equipment is top-notch and trainers are very supportive." },
  { name: "Priya S.", text: "Galaxy Fitness changed my fitness journey completely. Lost 15 kgs in 4 months with their guidance." },
  { name: "Arjun M.", text: "The CrossFit zone is amazing. Intense workouts with a great community feel." },
  { name: "Sneha R.", text: "Clean, well-maintained, and motivating atmosphere. Best investment I've made for my health." },
  { name: "Vikram D.", text: "Professional trainers who actually care about your progress. 5 stars all the way!" },
];

const TestimonialsSection = () => {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="section-padding bg-secondary/30 overflow-hidden">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">
            What Members <span className="text-gradient">Say</span>
          </h2>
          <p className="section-subtext">Real stories from our Galaxy Fitness family.</p>
        </motion.div>
      </div>

      {/* Auto-scrolling marquee */}
      <div className="overflow-hidden">
        <div className="marquee-track">
          {doubled.map((t, i) => (
            <div
              key={i}
              className="glass-card rounded-2xl p-6 min-w-[300px] md:min-w-[380px] mx-2 flex-shrink-0"
            >
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">"{t.text}"</p>
              <p className="font-heading text-foreground text-lg">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;