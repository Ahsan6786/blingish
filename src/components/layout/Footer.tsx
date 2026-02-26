import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/5 pt-20 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          {/* Brand Info */}
          <div className="flex flex-col space-y-6">
            <Link href="/" className="flex flex-col">
              <span className="text-2xl font-headline tracking-extreme uppercase text-primary">Blingish</span>
              <span className="text-[10px] tracking-extreme uppercase font-light text-muted-foreground">Atelier</span>
            </Link>
            <p className="text-muted-foreground text-sm font-light leading-relaxed">
              Curating high-end jewelry and bespoke artisan designs for the discerning connoisseur since 2012.
            </p>
            <div className="flex items-center space-x-4">
              <Link href="#" className="p-2 border border-white/10 hover:border-primary transition-colors">
                <Instagram className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 border border-white/10 hover:border-primary transition-colors">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="p-2 border border-white/10 hover:border-primary transition-colors">
                <Twitter className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-sm tracking-luxury uppercase">The Atelier</h4>
            <div className="flex flex-col space-y-3">
              <Link href="/collections" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Collections</Link>
              <Link href="/bespoke" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Bespoke Services</Link>
              <Link href="/about" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Our Story</Link>
              <Link href="/care" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Jewelry Care</Link>
            </div>
          </div>

          {/* Customer Care */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-sm tracking-luxury uppercase">Assistance</h4>
            <div className="flex flex-col space-y-3">
              <Link href="/contact" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Contact Concierge</Link>
              <Link href="/shipping" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Shipping & Returns</Link>
              <Link href="/faq" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">FAQs</Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-primary text-sm font-light transition-colors">Privacy Policy</Link>
            </div>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col space-y-6">
            <h4 className="text-sm tracking-luxury uppercase">Journal</h4>
            <p className="text-muted-foreground text-sm font-light">
              Receive updates on new collections and exclusive atelier invitations.
            </p>
            <form className="flex flex-col space-y-2">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-card border border-white/10 p-3 pr-12 text-sm focus:outline-none focus:border-primary transition-colors"
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 space-y-4 md:space-y-0">
          <p className="text-muted-foreground text-[10px] tracking-luxury uppercase">
            &copy; {new Date().getFullYear()} Blingish Atelier. All rights reserved.
          </p>
          <div className="flex items-center space-x-6">
            <span className="text-[10px] tracking-luxury uppercase text-muted-foreground/50">Paris</span>
            <span className="text-[10px] tracking-luxury uppercase text-muted-foreground/50">New York</span>
            <span className="text-[10px] tracking-luxury uppercase text-muted-foreground/50">London</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
