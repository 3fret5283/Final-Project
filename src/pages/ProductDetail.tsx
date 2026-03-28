import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import ProductCard from "@/components/ProductCard";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="pt-24 text-center min-h-screen">
        <h1 className="font-display text-4xl text-foreground">Comic Not Found</h1>
        <Link to="/products" className="text-primary mt-4 inline-block">← Back to Comics</Link>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4">
        <Link to="/products" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Comics
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="rounded-lg overflow-hidden marvel-border"
          >
            <img src={product.image} alt={product.name} className="w-full h-auto object-cover" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <span className="inline-block bg-primary/10 text-primary font-heading text-xs uppercase tracking-wider px-3 py-1 rounded-full w-fit mb-4">
              {product.category}
            </span>
            <h1 className="font-display text-4xl md:text-5xl text-foreground mb-4">{product.name}</h1>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">{product.description}</p>
            <p className="font-display text-5xl text-accent mb-8">${product.price}</p>
            <button
              onClick={handleAdd}
              className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground font-heading px-8 py-4 rounded-lg text-sm uppercase tracking-wider transition-all hover:scale-105 w-fit animate-pulse-glow"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-20">
            <h2 className="font-display text-3xl text-foreground mb-8">
              MORE FROM <span className="text-primary">{product.category.toUpperCase()}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
