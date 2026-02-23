export default function ServicesSection() {
  const services = [
    {
      title: 'Preventive Care',
      description: 'Regular check-ups, cleanings, and preventive treatments to maintain optimal oral health.',
      icon: '/assets/generated/icon-preventive.dim_64x64.png',
    },
    {
      title: 'Cosmetic Dentistry',
      description: 'Enhance your smile with veneers, bonding, and other aesthetic treatments.',
      icon: '/assets/generated/icon-cosmetic.dim_64x64.png',
    },
    {
      title: 'Orthodontics',
      description: 'Straighten your teeth with braces, aligners, and other orthodontic solutions.',
      icon: '/assets/generated/icon-orthodontics.dim_64x64.png',
    },
    {
      title: 'Dental Implants',
      description: 'Permanent tooth replacement solutions that look and feel natural.',
      icon: '/assets/generated/icon-implants.dim_64x64.png',
    },
    {
      title: 'Teeth Whitening',
      description: 'Professional whitening treatments for a brighter, more confident smile.',
      icon: '/assets/generated/icon-whitening.dim_64x64.png',
    },
    {
      title: 'Smile Makeovers',
      description: 'Comprehensive treatments to transform your smile completely.',
      icon: '/assets/generated/icon-makeover.dim_64x64.png',
    },
    {
      title: 'Restorative Treatments',
      description: 'Fillings, crowns, bridges, and other treatments to restore dental function.',
      icon: '/assets/generated/icon-restorative.dim_64x64.png',
    },
  ];

  return (
    <section id="services" className="py-20 bg-dental-light/10">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-dental-dark mb-4">
            Our Services
          </h2>
          <div className="w-24 h-1 bg-dental-accent mx-auto rounded-full mb-4" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental care solutions tailored to your needs
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-dental-light/20"
            >
              <div className="w-16 h-16 bg-dental-light/20 rounded-xl flex items-center justify-center mb-6">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="w-12 h-12 object-contain"
                />
              </div>
              
              <h3 className="text-xl font-bold text-dental-dark mb-3">
                {service.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
