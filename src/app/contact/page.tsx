import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors mb-24 group p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
        </Link>
        
        <div className="flex items-center justify-center">
          <p className="text-4xl md:text-7xl font-light tracking-extreme uppercase text-primary animate-pulse">
            abc
          </p>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
    </div>
  );
}