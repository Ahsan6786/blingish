import { Mail, Phone, MessageSquare, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <header className="max-w-4xl mx-auto text-center mb-24 animate-fade-in-up">
          <span className="text-primary text-sm tracking-extreme uppercase mb-4 block">Direct Assistance</span>
          <h1 className="text-4xl md:text-6xl mb-8 leading-tight">Concierge Services</h1>
          <p className="text-muted-foreground text-lg font-light leading-relaxed">
            Our private concierge team is available to assist with product inquiries, private viewing appointments, and after-sales care. Connect with us for personalized guidance.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
          <div className="bg-card/40 border border-white/5 p-10 flex flex-col items-center text-center hover:border-primary/40 transition-all duration-500">
            <Phone className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-sm tracking-luxury uppercase mb-4">Phone Support</h3>
            <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
              Connect directly with a jewelry expert for immediate assistance.
            </p>
            <p className="text-foreground font-medium">+44 (0) 20 7946 0123</p>
          </div>
          <div className="bg-card/40 border border-white/5 p-10 flex flex-col items-center text-center hover:border-primary/40 transition-all duration-500">
            <Mail className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-sm tracking-luxury uppercase mb-4">Email Inquiry</h3>
            <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
              Expect a response within 24 hours from our dedicated team.
            </p>
            <p className="text-foreground font-medium">concierge@blingish.com</p>
          </div>
          <div className="bg-card/40 border border-white/5 p-10 flex flex-col items-center text-center hover:border-primary/40 transition-all duration-500">
            <MessageSquare className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-sm tracking-luxury uppercase mb-4">Live Chat</h3>
            <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
              Available Monday to Friday, 9am - 6pm GMT for instant help.
            </p>
            <Button variant="outline" size="sm" className="tracking-luxury uppercase">Start Chat</Button>
          </div>
          <div className="bg-card/40 border border-white/5 p-10 flex flex-col items-center text-center hover:border-primary/40 transition-all duration-500">
            <Clock className="w-8 h-8 text-primary mb-6" />
            <h3 className="text-sm tracking-luxury uppercase mb-4">Hours</h3>
            <p className="text-muted-foreground text-sm font-light leading-relaxed mb-6">
              Our salon and support are open during the following hours.
            </p>
            <p className="text-foreground font-medium">Mon-Sat: 10am-7pm</p>
          </div>
        </div>

        <div className="bg-card/20 border border-white/5 p-12 lg:p-24 flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="max-w-xl">
            <h2 className="text-3xl mb-6">Visit Our London Salon</h2>
            <p className="text-muted-foreground mb-8 font-light leading-relaxed">
              Experience the craftsmanship of Blingish Atelier in person. Our private viewing room provides a discrete environment to explore our collections and discuss bespoke designs.
            </p>
            <div className="flex items-start space-x-4 mb-8">
              <MapPin className="w-6 h-6 text-primary shrink-0" />
              <p className="text-foreground">42 Savile Row, Mayfair, London, W1S 3ER</p>
            </div>
            <Button size="lg" className="tracking-extreme uppercase h-16 px-10">Request Appointment</Button>
          </div>
          <div className="w-full lg:w-1/2 aspect-video bg-muted relative overflow-hidden">
             <Image 
                src="https://picsum.photos/seed/blingish-salon/1200/800" 
                alt="Blingish Atelier Salon" 
                fill 
                className="object-cover brightness-50"
             />
             <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] tracking-extreme uppercase text-white/50">Atelier Interior</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
