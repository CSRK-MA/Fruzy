import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Emily Johnson',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    text: 'The mango ice cream is to die for! So creamy and made with real fruit. I can taste the difference compared to other places that use artificial flavors.'
  },
  {
    id: 2,
    name: 'David Chen',
    image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    text: 'I stop by Fruzy at least twice a week for their fresh watermelon juice. Perfect refreshment after my workout, and I love that they don\'t add any sugar!'
  },
  {
    id: 3,
    name: 'Sarah Williams',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4,
    text: 'My kids absolutely love this place. Their specialty smoothies are a hit with the whole family. The staff is also super friendly with children.'
  },
  {
    id: 4,
    name: 'Michael Rodriguez',
    image: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 5,
    text: 'Best ice cream in town, hands down! The pistachio flavor is incredible. I appreciate that they source ingredients locally whenever possible.'
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    image: 'https://images.pexels.com/photos/773371/pexels-photo-773371.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    rating: 4,
    text: 'I ordered the family combo for a small party and everyone was impressed. Will definitely be ordering from Fruzy for future gatherings!'
  }
];

const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const showPreviousTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };
  
  const showNextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };
  
  const getVisibleTestimonials = () => {
    // For mobile, show just the current testimonial
    // For desktop, show 3 testimonials centered on the current one
    const isMobile = window.innerWidth < 768;
    
    if (isMobile) {
      return [testimonials[currentIndex]];
    } else {
      // For desktop view, show 3 testimonials
      const indices = [];
      for (let i = -1; i <= 1; i++) {
        let index = currentIndex + i;
        
        // Handle wrapping around
        if (index < 0) {
          index = testimonials.length + index;
        } else if (index >= testimonials.length) {
          index = index - testimonials.length;
        }
        
        indices.push(index);
      }
      
      return indices.map(index => testimonials[index]);
    }
  };
  
  return (
    <section id="testimonials" className="py-16 md:py-24 bg-primary/10">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">What Our Customers Say</h2>
        
        <div className="relative max-w-5xl mx-auto">
          <div className="flex overflow-hidden">
            <div className="flex items-stretch gap-6 transition-transform duration-500 w-full justify-center">
              {getVisibleTestimonials().map((testimonial, index) => (
                <div
                  key={testimonial.id}
                  className={`flex-none w-full md:w-1/3 bg-white rounded-xl shadow-md p-6 transform transition-all duration-300 ${
                    index === 1 || window.innerWidth < 768
                      ? 'scale-100 opacity-100 z-10'
                      : 'scale-95 opacity-70'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="font-bold">{testimonial.name}</h3>
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4"
                            fill={i < testimonial.rating ? 'currentColor' : 'none'}
                            strokeWidth={i < testimonial.rating ? 0 : 2}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600">{testimonial.text}</p>
                </div>
              ))}
            </div>
          </div>
          
          <button
            onClick={showPreviousTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-0 bg-white p-2 rounded-full shadow-md text-primary z-20"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <button
            onClick={showNextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-0 bg-white p-2 rounded-full shadow-md text-primary z-20"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex justify-center mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              className={`w-3 h-3 mx-1 rounded-full ${
                index === currentIndex ? 'bg-primary' : 'bg-gray-300'
              }`}
              onClick={() => setCurrentIndex(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;