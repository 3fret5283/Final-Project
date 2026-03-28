import { motion } from "framer-motion";
import { Shield, Zap, Heart } from "lucide-react";

const About = () => (
  <div className="pt-20 pb-16 min-h-screen">
    <div className="container mx-auto px-4 max-w-4xl">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="font-display text-5xl md:text-7xl text-foreground mb-4">
          ABOUT <span className="text-primary">US</span>
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          We are the ultimate destination for Marvel comic enthusiasts. Our mission is to bring
          the greatest stories ever told to collectors and fans worldwide.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          { icon: Shield, title: "Authentic", desc: "Every comic in our collection is verified authentic and in pristine condition." },
          { icon: Zap, title: "Fast Delivery", desc: "Lightning-fast shipping to get your comics in your hands as soon as possible." },
          { icon: Heart, title: "Passion", desc: "Run by Marvel fans for Marvel fans. We live and breathe the Marvel Universe." },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15 }}
            viewport={{ once: true }}
            className="bg-card rounded-lg p-6 marvel-border text-center"
          >
            <item.icon size={40} className="text-primary mx-auto mb-4" />
            <h3 className="font-display text-2xl text-foreground mb-2">{item.title}</h3>
            <p className="text-muted-foreground text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-card rounded-lg p-8 marvel-border"
      >
        <h2 className="font-display text-3xl text-foreground mb-4">OUR <span className="text-accent">STORY</span></h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          Founded by lifelong Marvel fans, our store began as a small collection in a garage. Today, we're proud to offer
          one of the most comprehensive Marvel comic collections available online.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          From classic Silver Age issues to the latest releases, we curate every title with the same passion that Stan Lee
          brought to creating these legendary characters. Excelsior!
        </p>
      </motion.div>
    </div>
  </div>
);

export default About;
