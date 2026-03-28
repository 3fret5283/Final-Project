import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill all fields");
      return;
    }
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-7xl text-foreground mb-4">
            CONTACT <span className="text-primary">US</span>
          </h1>
          <p className="text-muted-foreground text-lg">Have questions? We'd love to hear from you.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <input
              type="text"
              placeholder="Your Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-card border border-border text-foreground px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
              required
            />
            <input
              type="email"
              placeholder="Your Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-card border border-border text-foreground px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground"
              required
            />
            <textarea
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              rows={5}
              className="w-full bg-card border border-border text-foreground px-4 py-3 rounded-lg outline-none focus:ring-2 focus:ring-primary placeholder:text-muted-foreground resize-none"
              required
            />
            <button
              type="submit"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-heading px-8 py-3 rounded-lg text-sm uppercase tracking-wider transition-all hover:scale-105"
            >
              <Send size={16} /> Send Message
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {[
              { icon: Mail, label: "Email", value: "YousefElsersfy@gmail.com" },
              { icon: Phone, label: "Phone", value: "+20 01286177533" },
              { icon: MapPin, label: "Location", value: "Sammnoud Cityn" },
            ].map((item) => (
              <div key={item.label} className="flex items-start gap-4 bg-card rounded-lg p-4 marvel-border">
                <item.icon size={24} className="text-primary mt-1 flex-shrink-0" />
                <div>
                  <p className="font-heading text-sm text-foreground">{item.label}</p>
                  <p className="text-muted-foreground text-sm">{item.value}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
