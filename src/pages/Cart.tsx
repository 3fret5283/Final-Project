import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";

const Cart = () => {
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (items.length === 0) {
    return (
      <div className="pt-24 min-h-screen flex flex-col items-center justify-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center">
          <ShoppingBag size={64} className="text-muted-foreground mx-auto mb-4" />
          <h1 className="font-display text-4xl text-foreground mb-2">YOUR CART IS EMPTY</h1>
          <p className="text-muted-foreground mb-6">Looks like you haven't added any comics yet.</p>
          <Link
            to="/products"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-heading px-6 py-3 rounded-lg text-sm uppercase tracking-wider transition-all"
          >
            Browse Comics
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="font-display text-5xl text-foreground mb-8">
          YOUR <span className="text-primary">CART</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-card rounded-lg p-4 marvel-border flex gap-4"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-28 object-cover rounded"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-heading text-sm text-foreground">{item.product.name}</h3>
                    <p className="text-muted-foreground text-xs">{item.product.category}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="bg-secondary text-foreground p-1 rounded hover:bg-secondary/80 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="font-heading text-sm text-foreground w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="bg-secondary text-foreground p-1 rounded hover:bg-secondary/80 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <span className="font-display text-xl text-accent">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-destructive hover:text-destructive/80 p-1 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-card rounded-lg p-6 marvel-border h-fit sticky top-24">
            <h2 className="font-display text-2xl text-foreground mb-4">ORDER SUMMARY</h2>
            <div className="space-y-3 border-b border-border pb-4 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="text-foreground">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-accent">Free</span>
              </div>
            </div>
            <div className="flex justify-between mb-6">
              <span className="font-heading text-foreground">Total</span>
              <span className="font-display text-3xl text-accent">${totalPrice.toFixed(2)}</span>
            </div>
            <Link
              to="/checkout"
              className="block w-full text-center bg-primary hover:bg-primary/90 text-primary-foreground font-heading px-6 py-3 rounded-lg text-sm uppercase tracking-wider transition-all hover:scale-105"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
