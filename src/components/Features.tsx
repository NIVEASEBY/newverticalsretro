import { motion } from "framer-motion";
import { 
  Lock, 
  Droplets, 
  Layers, 
  Grip, 
  Wind, 
  Shield,
  Palette,
  Wrench 
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Lock,
      title: "Multi Point Locking",
      description: "Secure locking at multiple points prevents noise, air, and water leakage.",
    },
    {
      icon: Layers,
      title: "Fusion Welded Joint",
      description: "Fused corners have greater strength compared to screwed and painted joints.",
    },
    {
      icon: Wind,
      title: "Weather Seal",
      description: "EPDM weather seals ensure tight sealing and air-tight packing.",
    },
    {
      icon: Shield,
      title: "Steel Reinforcement",
      description: "1.5mm hot dip galvanized steel adds strength and sturdiness.",
    },
    {
      icon: Layers,
      title: "Multi Chambered",
      description: "Multiple chambers with 2.3mm-2.5mm wall thickness for durability.",
    },
    {
      icon: Droplets,
      title: "Drain Holes",
      description: "Separate drainage chambers to drain out water effectively.",
    },
    {
      icon: Grip,
      title: "Sliding Roller",
      description: "Premium rollers ensure smooth maneuverability and durability.",
    },
    {
      icon: Palette,
      title: "Aesthetics",
      description: "Wide color palette with laminated wood-like finishes available.",
    },
    {
      icon: Wrench,
      title: "Friction Stay",
      description: "SS 304 grade mechanism enables smooth window opening.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-secondary/20 text-foreground font-medium text-sm mb-4">
            Technical Features
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Finest in Form & Functionality
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Every window is engineered with precision components for superior performance and longevity.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 bg-card rounded-2xl border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <feature.icon className="h-7 w-7 text-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Window Finishes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 gradient-bg rounded-3xl"
        >
          <h3 className="font-display font-semibold text-xl text-foreground mb-6 text-center">
            Available Finishes
          </h3>
          <div className="flex flex-wrap justify-center gap-6">
            {[
              { name: "White", color: "bg-white border-2 border-border" },
              { name: "Mahogany", color: "bg-[#4a0e0e]" },
              { name: "Walnut", color: "bg-[#5c4033]" },
              { name: "Golden Oak", color: "bg-[#c49a6c]" },
            ].map((finish) => (
              <div key={finish.name} className="flex flex-col items-center gap-2">
                <div className={`w-16 h-16 rounded-xl ${finish.color} shadow-card`} />
                <span className="text-sm font-medium text-foreground">{finish.name}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
