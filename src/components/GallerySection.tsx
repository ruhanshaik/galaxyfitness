import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import cardioImg from "@/assets/cardio.jpg";
import weightsImg from "@/assets/weights.jpg";
import crossfitImg from "@/assets/crossfit.jpg";
import heroImg from "@/assets/hero-gym.jpg";

const images = [
  { src: cardioImg, alt: "Cardio Section", label: "Cardio Zone", tall: true },
  { src: weightsImg, alt: "Weight Training Zone", label: "Weight Training", tall: false },
  { src: crossfitImg, alt: "Crossfit Area", label: "CrossFit Area", tall: true },
  { src: heroImg, alt: "Gym Interior", label: "Main Floor", tall: false },
  { src: weightsImg, alt: "Training Area", label: "Free Weights", tall: false },
  { src: cardioImg, alt: "Cardio Equipment", label: "Treadmill Zone", tall: true },
];

const GallerySection = () => {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding bg-secondary/30">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="section-heading">
            Inside the <span className="text-gradient">Club</span>
          </h2>
          <p className="section-subtext">World-class equipment. Hardcore atmosphere. Your second home.</p>
        </motion.div>

        {/* Pinterest / Masonry Layout */}
        <div className="masonry-grid">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-xl overflow-hidden cursor-pointer group"
              onClick={() => setSelected(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                  img.tall ? "h-72 md:h-96" : "h-48 md:h-64"
                }`}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-background/80 to-transparent">
                <p className="font-heading text-sm text-foreground tracking-wider">{img.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/90 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <button className="absolute top-6 right-6 text-foreground" onClick={() => setSelected(null)}>
              <X size={32} />
            </button>
            <motion.img
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              src={images[selected].src}
              alt={images[selected].alt}
              className="max-w-full max-h-[85vh] rounded-2xl object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;