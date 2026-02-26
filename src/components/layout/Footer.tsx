import Link from 'next/link';
import { Instagram, Facebook, Twitter, Mail, ArrowRight } from 'lucide-react';

export default function Footer() {
  const instagramUrl = "https://www.instagram.com/blingish_jewels_?igsh=YXUxNjUyemUxZ2x4";

  return (
    <footer className="bg-background border-t border-white/5 pt-24 pb-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
          
          {/* Brand Info - Spans 4 columns on large screens */}
          <div className="lg:col-span-4 flex flex-col items-start space-y-8">
            <Link href="/" className="flex flex-col group">
              <span className="text-3xl font-headline tracking-extreme uppercase text-primary transition-colors group-hover:text-primary/80 leading-none">Blingish</span>
              <span className="text-[10px] tracking-[0.6em] uppercase font-light text-muted-foreground mt-2">Jewels</span>
            </Link>
            <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xs tracking-wide">
              Curating high-end jewelry and bespoke artisan designs for the discerning connoisseur since 2012.
            </p>
            <div className="flex items-center space-x-5">
              <Link href={instagramUrl} target="_blank" className="text-white/40 hover:text-primary transition-colors duration-500">
                <Instagram className="w-4 h-4" />
              </Link>
              <Link href="#" className="text-white/40 hover:text-primary transition-colors duration-500">
                <Facebook className="w-4 h-4" />
              </Link>
              <Link href="#" className="text-white/40 hover:text-primary transition-colors duration-500">
                <Twitter className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* The Atelier - Spans 2 columns */}
          <div className="lg:col-span-2 flex flex-col space-y-8">
            <h4 className="text-[10px] tracking-extreme uppercase text-primary font-bold">The Atelier</h4>
            <nav className="flex flex-col space-y-4">
              <Link href="/collections" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">Collections</Link>
              <Link href="/about" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">Our Story</Link>
              <Link href="/care" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">Jewelry Care</Link>
            </nav>
          </div>

          {/* Assistance - Spans 2 columns */}
          <div className="lg:col-span-2 flex flex-col space-y-8">
            <h4 className="text-[10px] tracking-extreme uppercase text-primary font-bold">Assistance</h4>
            <nav className="flex flex-col space-y-4">
              <Link href="/contact" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">Contact Concierge</Link>
              <Link href="/shipping" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">Shipping & Returns</Link>
              <Link href="/faq" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">FAQs</Link>
              <Link href="/privacy" className="text-muted-foreground hover:text-white text-xs font-light tracking-luxury transition-colors duration-300">Privacy Policy</Link>
            </nav>
          </div>

          {/* Journal - Spans 4 columns */}
          <div className="lg:col-span-4 flex flex-col space-y-8">
            <h4 className="text-[10px] tracking-extreme uppercase text-primary font-bold">Journal</h4>
            <p className="text-muted-foreground text-xs font-light leading-relaxed tracking-wide">
              Receive updates on new collections and exclusive atelier invitations.
            </p>
            <form className="relative group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-transparent border-b border-white/10 py-3 pr-10 text-xs font-light tracking-luxury focus:outline-none focus:border-primary transition-colors placeholder:text-white/20"
              />
              <button className="absolute right-0 bottom-3 text-primary/40 hover:text-primary transition-colors duration-500">
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col items-center">
          <p className="text-muted-foreground text-[9px] tracking-[0.4em] uppercase text-center font-light">
            &copy; 2026 Blingish Jewels. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
