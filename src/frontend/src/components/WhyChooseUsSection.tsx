import { Clock, Cpu, Stethoscope, Heart, Building2 } from 'lucide-react';

export default function WhyChooseUsSection() {
  const features = [
    {
      icon: Clock,
      title: '24/7 Availability',
      description: 'Open 24 hours for your convenience. We\'re here whenever you need us.',
      detail: 'Average Visit Duration: 25 minutes to 3 hours',
    },
    {
      icon: Cpu,
      title: 'Advanced Technology',
      description: 'State-of-the-art equipment and modern dental techniques for superior care.',
      detail: 'Latest digital imaging and treatment tools',
    },
    {
      icon: Stethoscope,
      title: 'Experienced Dentists',
      description: 'Highly qualified professionals with years of expertise in dental care.',
      detail: 'Specialized in all dental procedures',
    },
    {
      icon: Heart,
      title: 'Patient-Centered Care',
      description: 'Your comfort and satisfaction are our top priorities in every treatment.',
      detail: 'Personalized treatment plans',
    },
    {
      icon: Building2,
      title: 'Modern Amenities',
      description: 'Clean, well-maintained clinic with a welcoming and comfortable environment.',
      detail: 'Comfortable waiting area and treatment rooms',
    },
  ];

  return (
    <section id="why-choose-us" className="py-20 bg-white">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dental-dark mb-4">
            Why Choose Us
          </h2>
          <div className="w-24 h-1 bg-dental-accent mx-auto rounded-full mb-4" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Experience the difference with our commitment to excellence
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-dental-light/10 to-white rounded-2xl p-8 border-2 border-dental-light/30 hover:border-dental-accent/50 transition-all duration-300 hover:shadow-lg"
              >
                <div className="w-16 h-16 bg-dental-accent rounded-xl flex items-center justify-center mb-6 shadow-md">
                  <Icon className="h-8 w-8 text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-dental-dark mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-700 leading-relaxed mb-3">
                  {feature.description}
                </p>
                
                <p className="text-sm text-dental-accent font-medium">
                  {feature.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
