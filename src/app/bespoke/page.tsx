import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Mail, Phone, MapPin, Send, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function BespokePage() {
  const bespokeImg = PlaceHolderImages.find(img => img.id === 'bespoke-hero');

  return (
    <div className="pt-48 pb-24 bg-background min-h-screen">
      <div className="container mx-auto px-6">
        <Link href="/" className="inline-flex items-center text-[10px] tracking-extreme uppercase text-muted-foreground hover:text-primary transition-colors mb-12 group">
          <ArrowLeft className="w-3 h-3 mr-4 transition-transform group-hover:-translate-x-1" />
          Back to Home
        </Link>

        <header className="max-w-4xl mx-auto text-center mb-24 animate-fade-in-up">
          <span className="text-primary text-sm tracking-extreme uppercase mb-4 block">Custom Craftsmanship</span>
          <h1 className="text-4xl md:text-6xl mb-8 leading-tight font-light">Bespoke Inquiry</h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            Your journey to a one-of-a-kind masterpiece begins here. Our bespoke service allows you to work directly with our designers to create jewelry that captures your personal vision.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 bg-card/20 border border-white/5 p-8 lg:p-16 rounded-[2rem]">
          <div className="flex flex-col space-y-12">
            <div>
              <h2 className="text-2xl mb-8 font-light tracking-luxury uppercase">Tell Us Your Vision</h2>
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-luxury uppercase text-muted-foreground">Full Name</label>
                    <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Evelyn Thorne" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] tracking-luxury uppercase text-muted-foreground">Email Address</label>
                    <input type="email" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="evelyn@example.com" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] tracking-luxury uppercase text-muted-foreground">Service Interest</label>
                  <select className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option className="bg-background">Custom Engagement Ring</option>
                    <option className="bg-background">Heritage Reconstruction</option>
                    <option className="bg-background">Occasion Masterpiece</option>
                    <option className="bg-background">General Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] tracking-luxury uppercase text-muted-foreground">Estimated Budget</label>
                  <select className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                    <option className="bg-background">$5,000 - $10,000</option>
                    <option className="bg-background">$10,000 - $25,000</option>
                    <option className="bg-background">$25,000 - $50,000</option>
                    <option className="bg-background">$50,000+</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] tracking-luxury uppercase text-muted-foreground">Describe Your Dream Piece</label>
                  <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors resize-none" placeholder="I am looking for a rose gold ring with a vintage halo setting..." />
                </div>

                <Button className="w-full h-16 tracking-extreme uppercase text-sm rounded-full">
                  Send Inquiry <Send className="ml-2 w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="relative aspect-[4/5] lg:aspect-auto flex-grow overflow-hidden bg-muted mb-12 rounded-[2rem]">
              {bespokeImg && (
                <Image
                  src={bespokeImg.imageUrl}
                  alt={bespokeImg.description}
                  fill
                  className="object-cover brightness-[0.7]"
                  data-ai-hint={bespokeImg.imageHint}
                />
              )}
              <div className="absolute inset-0 p-12 flex flex-col justify-end bg-gradient-to-t from-background via-transparent to-transparent">
                <h3 className="text-2xl mb-4 text-white font-light tracking-luxury uppercase">The Atelier Experience</h3>
                <p className="text-white/70 text-sm leading-relaxed font-light">
                  A bespoke journey typically spans 6-12 weeks, involving hand-sketched designs, meticulous gemstone selection, and multiple fittings in our private London salon.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1 tracking-luxury uppercase text-[10px]">Flagship Salon</h4>
                  <p className="text-muted-foreground font-light">42 Savile Row, Mayfair<br />London, W1S 3ER</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-bold mb-1 tracking-luxury uppercase text-[10px]">Direct Concierge</h4>
                  <p className="text-muted-foreground font-light">+44 (0) 20 7946 0123</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
