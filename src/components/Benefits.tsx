import { motion } from "framer-motion";
import { 
  Bug, 
  Wrench, 
  Shield, 
  Sun, 
  Wind, 
  DollarSign, 
  Leaf, 
  Flame 
} from "lucide-react";

const Benefits = () => {
  const benefits = [
    {
      icon: Bug,
      title: "Termite Resistant",
      description: "No damage from termites or pests",
    },
    {
      icon: Wrench,
      title: "Low Maintenance",
      description: "Easy to clean and maintain",
    },
    {
      icon: Shield,
      title: "Impact Resistance",
      description: "Durable against physical impact",
    },
    {
      icon: Sun,
      title: "UV Resistance",
      description: "No fading or discoloration",
    },
    {
      icon: Wind,
      title: "Bug Screen",
      description: "Keep insects out naturally",
    },
    {
      icon: DollarSign,
      title: "Cost Effective",
      description: "Great value for money",
    },
    {
      icon: Leaf,
      title: "Indoor Air Quality",
      description: "Better ventilation control",
    },
    {
      icon: Flame,
      title: "Fire Retardant",
      description: "Self-extinguishing material",
    },
  ];

  return (
    <section id="benefits" className="py-20 gradient-bg relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm mb-4">
            Why Choose uPVC
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            uPVC Benefits
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover why uPVC is the preferred choice for modern windows and doors in residential and commercial buildings.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 bg-card rounded-2xl shadow-card hover:shadow-hover text-center transition-all duration-300"
            >
              <div className="w-16 h-16 mx-auto rounded-full gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <benefit.icon className="h-8 w-8 text-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-1">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 grid md:grid-cols-3 gap-8"
        >
          {[
            { value: "500+", label: "Happy Customers" },
            { value: "1000+", label: "Projects Completed" },
            { value: "10+", label: "Years Experience" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 bg-card rounded-2xl shadow-card border border-primary/10"
            >
              <p className="text-4xl font-display font-bold text-gradient mb-2">{stat.value}</p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
