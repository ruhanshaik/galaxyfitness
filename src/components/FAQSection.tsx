import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What are your gym timings?", a: "We are open from 5:00 AM to 10:00 PM, Monday through Saturday. Sundays: 6:00 AM to 12:00 PM." },
  { q: "Do you offer personal training?", a: "Yes! We have certified personal trainers available for one-on-one sessions. Included in Premium and Elite plans, or available as add-on." },
  { q: "Is there parking available?", a: "Yes, we have free two-wheeler and four-wheeler parking right outside the gym premises at Cowl Bazaar." },
  { q: "Can I freeze my membership?", a: "Membership freeze is available for Elite plan holders for up to 30 days per year. Contact the front desk for details." },
  { q: "Do you have separate sections for women?", a: "We have dedicated timings and zones to ensure a comfortable workout environment for all members." },
  { q: "What equipment do you have?", a: "We feature a full range of strength training, cardio, CrossFit, functional training equipment from top brands." },
];

const FAQSection = () => {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="section-subtext">Got questions? We've got answers.</p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="glass-card rounded-xl px-5 border-none"
            >
              <AccordionTrigger className="font-heading text-lg text-foreground text-left hover:text-primary hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground font-body pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default FAQSection;