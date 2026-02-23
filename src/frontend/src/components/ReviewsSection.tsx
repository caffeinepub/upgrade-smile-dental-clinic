import { Star, Quote } from 'lucide-react';

export default function ReviewsSection() {
  const reviews = [
    {
      text: 'Too good service. Clean and well maintained clinic. Very nice behaviour.',
      author: 'Piyali Smp',
    },
    {
      text: 'I highly recommend both doctor and staff.',
      author: 'Nasim Mondal',
    },
    {
      text: 'Very efficient and professional place with all kind of modern amenities.',
      author: 'Tania Ghosh',
    },
  ];

  return (
    <section id="reviews" className="py-20 bg-dental-dark text-white">
      <div className="container px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Patient Reviews
          </h2>
          <div className="w-24 h-1 bg-dental-accent mx-auto rounded-full mb-6" />
          
          <div className="flex items-center justify-center gap-2 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-8 w-8 fill-dental-accent text-dental-accent" />
            ))}
          </div>
          <div className="text-2xl font-bold text-dental-light mb-2">5.0 Rating</div>
          <p className="text-dental-light/80">Based on Google Reviews</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-300"
            >
              <Quote className="h-10 w-10 text-dental-accent mb-4" />
              
              <p className="text-lg leading-relaxed mb-6 text-white/90">
                "{review.text}"
              </p>
              
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-dental-accent text-dental-accent" />
                  ))}
                </div>
              </div>
              
              <div className="mt-4 pt-4 border-t border-white/20">
                <p className="font-semibold text-dental-light">
                  {review.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
