import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const ProductCard = ({ product, index = 0 }: { product: Product; index?: number }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link to={`/products/${product.id}`} className="group block">
        <div className="bg-card rounded-lg overflow-hidden marvel-border transition-all duration-300 hover:card-glow hover:border-primary/60 hover:-translate-y-2">
          <div className="relative aspect-[2/3] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 bg-primary/90 text-primary-foreground px-2 py-1 rounded text-xs font-heading uppercase">
              {product.category}
            </span>
          </div>
          <div className="p-4 space-y-2">
            <h3 className="font-heading text-sm text-foreground truncate">{product.name}</h3>
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl text-accent">${product.price}</span>
              <button
                onClick={handleAddToCart}
                className="bg-primary hover:bg-primary/80 text-primary-foreground p-2 rounded-md transition-colors"
              >
                <ShoppingCart size={16} />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
