import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/data/products";

const Index = () => {
  const featured = products.filter((p) => p.featured);

  return (
    <div>
      <HeroSection />


      {/* Featured */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-4xl md:text-5xl text-foreground text-center mb-10">
            FEATURED <span className="text-accent">PICKS</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              to="/products"
              className="inline-flex items-center font-heading text-sm uppercase tracking-wider text-primary hover:text-accent transition-colors"
            >
              View All Comics →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 hero-gradient">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-6xl text-foreground mb-4 text-glow">
              JOIN THE <span className="text-primary">MARVEL</span> UNIVERSE
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto mb-8">
              Get exclusive access to limited edition comics, early releases, and collector's items.
            </p>
            <Link
              to="/products"
              className="inline-flex bg-primary hover:bg-primary/90 text-primary-foreground font-heading px-8 py-4 rounded-lg text-sm uppercase tracking-wider transition-all hover:scale-105"
            >
              Start Collecting
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Index;
