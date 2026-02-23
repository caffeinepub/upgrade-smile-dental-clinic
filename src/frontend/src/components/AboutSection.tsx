import { Award, Users, Heart, Clock } from 'lucide-react';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-dental-dark mb-4">
              About Us
            </h2>
            <div className="w-24 h-1 bg-dental-accent mx-auto rounded-full" />
          </div>
          
          <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-12">
            <p className="text-xl text-center mb-8">
              <strong className="text-dental-dark">Upgrade Smile Dental Clinic for a Healthy Smile.</strong>
            </p>
            
            <p className="text-lg">
              At Upgrade Smile, we are committed to providing top-quality dental care with advanced 
              technology and a patient-centered approach. Our experienced team offers a full range of 
              dental services, including preventive care, cosmetic dentistry, orthodontics, and 
              restorative treatments.
            </p>
            
            <p className="text-lg">
              We prioritize patient comfort, ensuring a stress-free and personalized experience in a 
              modern, welcoming environment. Whether you need routine check-ups, teeth whitening, 
              dental implants, or smile makeovers, we are dedicated to helping you achieve optimal 
              oral health and confidence.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-dental-light/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="h-8 w-8 text-dental-accent" />
              </div>
              <div className="text-2xl font-bold text-dental-dark">5.0</div>
              <div className="text-sm text-gray-600">Rating</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-dental-light/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="h-8 w-8 text-dental-accent" />
              </div>
              <div className="text-2xl font-bold text-dental-dark">Expert</div>
              <div className="text-sm text-gray-600">Team</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-dental-light/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Heart className="h-8 w-8 text-dental-accent" />
              </div>
              <div className="text-2xl font-bold text-dental-dark">Patient</div>
              <div className="text-sm text-gray-600">Centered</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-dental-light/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="h-8 w-8 text-dental-accent" />
              </div>
              <div className="text-2xl font-bold text-dental-dark">24/7</div>
              <div className="text-sm text-gray-600">Open</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
