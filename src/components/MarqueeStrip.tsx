const items = [
  "STRENGTH TRAINING",
  "CARDIO ZONE",
  "CROSSFIT",
  "PERSONAL TRAINING",
  "DIET PLANS",
  "ZUMBA",
  "YOGA",
  "FUNCTIONAL TRAINING",
];

const MarqueeStrip = () => {
  return (
    <div className="bg-primary py-3 overflow-hidden">
      <div className="marquee-track">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-heading text-primary-foreground text-lg md:text-xl tracking-widest mx-8 whitespace-nowrap flex items-center gap-3"
          >
            <span className="w-2 h-2 rounded-full bg-primary-foreground/60" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default MarqueeStrip;