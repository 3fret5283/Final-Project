import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t border-border py-12">
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <span className="font-display text-2xl text-primary">MARVEL</span>
          <span className="font-heading text-xs text-muted-foreground ml-1">COMICS</span>
          <p className="text-muted-foreground text-sm mt-3">
            Your ultimate destination for Marvel comic books and collectibles.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-sm uppercase text-foreground mb-3">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {["/", "/products", "/about", "/contact"].map((path) => (
              <Link key={path} to={path} className="text-muted-foreground hover:text-primary text-sm transition-colors">
                {path === "/" ? "Home" : path.slice(1).charAt(0).toUpperCase() + path.slice(2)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h4 className="font-heading text-sm uppercase text-foreground mb-3">Contact</h4>
          <p className="text-muted-foreground text-sm">marvelcomics@store.com</p>
          <p className="text-muted-foreground text-sm">New York, NY</p>
        </div>
      </div>
      <div className="border-t border-border mt-8 pt-6 text-center">
        <p className="text-muted-foreground text-xs">
          © 2026 Marvel Comics Store. All rights reserved. This is a fictional store for educational purposes.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
