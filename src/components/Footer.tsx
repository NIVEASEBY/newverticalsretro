import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => {
  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Products", href: "#products" },
    { label: "Features", href: "#features" },
    { label: "Contact", href: "#contact" },
  ];

  const products = [
    "Sliding Windows",
    "Casement Windows",
    "Bay Windows",
    "Fixed Windows",
    "Sliding Doors",
    "Casement Doors",
  ];

  return (
    <footer className="bg-foreground text-background">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center mb-6">
              <div className="relative">
                <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center">
                  <span className="text-foreground font-display font-bold text-lg">N</span>
                </div>
                <div className="absolute -right-1 -bottom-1 w-4 h-4 bg-secondary rounded-sm rotate-45" />
              </div>
              <div className="ml-3">
                <span className="font-display font-bold text-xl text-background">newverticals</span>
                <p className="text-[10px] text-background/70 tracking-wider uppercase">uPVC Windows & Doors</p>
              </div>
            </div>
            <p className="text-background/70 text-sm leading-relaxed mb-6">
              Premium quality uPVC windows and doors with modern manufacturing technology. Serving Bangalore since 2015.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Products</h4>
            <ul className="space-y-3">
              {products.map((product) => (
                <li key={product}>
                  <a
                    href="#products"
                    className="text-background/70 hover:text-primary transition-colors text-sm"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/70 text-sm">
                  BTM Layout, 1st Phase, Bangalore - 560 068
                </span>
              </li>
              <li>
                <a href="tel:+919513900789" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm">
                  <Phone className="h-5 w-5 text-primary" />
                  +91 95139 00789
                </a>
              </li>
              <li>
                <a href="mailto:newverticals45@gmail.com" className="flex items-center gap-3 text-background/70 hover:text-primary transition-colors text-sm">
                  <Mail className="h-5 w-5 text-primary" />
                  newverticals45@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/50 text-sm">
              © 2024 New Verticals. All rights reserved.
            </p>
            <a
              href="https://www.nvupvcwindows.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary font-medium text-sm hover:underline"
            >
              www.nvupvcwindows.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
