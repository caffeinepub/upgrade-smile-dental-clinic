import { useState } from 'react';
import { Button } from './ui/button';
import { Phone, Calendar } from 'lucide-react';
import AppointmentModal from './AppointmentModal';

export default function HeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: 'url(/assets/generated/hero-dental.dim_1920x1080.png)',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-dental-dark/90 via-dental-dark/70 to-transparent" />
        
        <div className="container relative z-10 px-4 py-20">
          <div className="max-w-3xl">
            <div className="mb-8">
              <img
                src="/assets/generated/logo-upgrade-smile.dim_200x200.png"
                alt="Upgrade Smile Dental Clinic"
                className="h-24 w-24 mb-6"
              />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Upgrade Smile<br />
              <span className="text-dental-light">Dental Clinic</span>
            </h1>
            
            <p className="text-2xl md:text-3xl text-dental-light mb-4 font-light">
              Your Smile, Our Priority
            </p>
            
            <p className="text-lg text-white/90 mb-8 max-w-2xl">
              Experience world-class dental care in Kolkata with our team of experienced professionals. 
              Open 24 hours for your convenience.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-dental-accent hover:bg-dental-accent/90 text-white text-lg px-8 py-6 rounded-full shadow-lg"
                onClick={() => setIsModalOpen(true)}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Appointment
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-dental-dark text-lg px-8 py-6 rounded-full"
                asChild
              >
                <a href="tel:08100685532">
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </div>
            
            <div className="mt-12 flex items-center gap-8 text-white">
              <div>
                <div className="text-3xl font-bold text-dental-light">5.0</div>
                <div className="text-sm">Google Rating</div>
              </div>
              <div className="h-12 w-px bg-white/30" />
              <div>
                <div className="text-3xl font-bold text-dental-light">24/7</div>
                <div className="text-sm">Available</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
