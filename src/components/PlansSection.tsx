import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Check, Star } from "lucide-react";

const plans = [
  {
    name: "Standard",
    duration: "1 Month",
    price: "999",
    features: ["Basic Gym Access", "Locker Facility", "Open Gym Hours", "Basic Equipment Access"],
    popular: false,
  },
  {
    name: "Iron Premium",
    duration: "3 Months",
    price: "2,499",
    features: [
      "Access to All Zones",
      "1 Free PT Session",
      "Personalized Diet Chart",
      "Locker & Towel Service",
      "Priority Booking",
    ],
    popular: true,
  },
  {
    name: "Elite",
    duration: "Yearly",
    price: "7,999",
    features: [
      "Full Unlimited Access",
      "Merchandise Kit",
      "Freeze Membership Option",
      "Monthly Body Assessment",
      "Dedicated Trainer",
      "Nutrition Consultation",
    ],
    popular: false,
  },
];

const PlansSection = () => {
  return (
    <section id="plans" className="section-padding bg-background">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground">
            Choose Your <span className="text-gradient">Plan</span>
          </h2>
          <p className="text-muted-foreground mt-3 font-body">Invest in yourself. Pick the plan that fits your goals.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`glass-card rounded-2xl p-6 md:p-8 relative flex flex-col ${
                plan.popular ? "border-primary/50 glow-border" : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-heading uppercase tracking-wider flex items-center gap-1">
                  <Star size={12} /> Most Popular
                </div>
              )}

              <h3 className="font-heading text-2xl font-bold text-foreground">{plan.name}</h3>
              <p className="text-muted-foreground text-sm font-body mt-1">{plan.duration}</p>

              <div className="mt-6 mb-6">
                <span className="text-muted-foreground text-sm">₹</span>
                <span className="font-heading text-4xl md:text-5xl font-bold text-foreground">{plan.price}</span>
              </div>

              <ul className="space-y-3 flex-1 mb-8">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-muted-foreground font-body">
                    <Check size={16} className="text-primary mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <Button variant={plan.popular ? "hero" : "heroOutline"} size="lg" className="w-full">
                Choose Plan
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlansSection;
