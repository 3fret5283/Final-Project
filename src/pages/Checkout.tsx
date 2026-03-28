import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { toast } from "sonner";

const Checkout = () => {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", address: "", phone: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.address || !form.phone) {
      toast.error("Please fill all fields");
      return;
    }
    setSubmitting(true);

    // Try backend, fallback to mock
    try {
      await fetch("http://localhost:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: form.name,
          email: form.email,
          address: form.address,
          phone: form.phone,
          total_price: totalPrice,
          items: items.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
        }),
      });
    } catch {
      // Backend not running — that's okay
    }

    setTimeout(() => {
      clearCart();
      toast.success("Order placed successfully! 🎉");
      setSubmitting(false);
      navigate("/");
    }, 1000);
  };

  if (items.length === 0) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="font-display text-5xl text-foreground mb-8">
          CHECK<span className="text-primary">OUT</span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="font-heading text-sm uppercase text-foreground mb-2">Shipping Details</h2>
            {[
              { name: "name", label: "Full Name", type: "text" },
              { name: "email", label: "Email", type: "email" },
              { name: "phone", label: "Phone", type: "tel" },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-muted-foreground text-sm mb-1 block">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  className="w-full bg-card border border-border text-foreground px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
                  required
                />
              </div>
            ))}
            <div>
              <label className="text-muted-foreground text-sm mb-1 block">Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                className="w-full bg-card border border-border text-foreground px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground resize-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-heading px-6 py-4 rounded-lg text-sm uppercase tracking-wider transition-all hover:scale-105 disabled:opacity-50"
            >
              {submitting ? "Processing..." : `Place Order — $${totalPrice.toFixed(2)}`}
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-card rounded-lg p-6 marvel-border h-fit"
          >
            <h2 className="font-display text-2xl text-foreground mb-4">ORDER SUMMARY</h2>
            <div className="space-y-3 max-h-60 overflow-y-auto">
              {items.map((item) => (
                <div key={item.product.id} className="flex justify-between text-sm">
                  <span className="text-foreground">
                    {item.product.name} × {item.quantity}
                  </span>
                  <span className="text-accent">${(item.product.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-border mt-4 pt-4 flex justify-between">
              <span className="font-heading text-foreground">Total</span>
              <span className="font-display text-3xl text-accent">${totalPrice.toFixed(2)}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
