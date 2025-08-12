import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const SpecialOffers: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  useEffect(() => {
    // Set end date to 7 days from now
    const endDate = new Date();
    endDate.setDate(endDate.getDate() + 7);
    
    const timer = setInterval(() => {
      const now = new Date();
      const difference = endDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        clearInterval(timer);
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const offers = [
    {
      title: "Summer Cooler Combo",
      description: "Get any 2 fruit juices and 1 ice cream scoop",
      discount: "20% OFF",
      image: "https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      background: "bg-primary"
    },
    {
      title: "Family Pack Special",
      description: "3 Juices + 2 Scoops Ice Cream",
      price: "$12.99",
      image: "https://images.pexels.com/photos/1291712/pexels-photo-1291712.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      background: "bg-secondary"
    },
    {
      title: "Smoothie Madness",
      description: "Buy 2 smoothies, get 1 free every Tuesday",
      discount: "Get 1 Free",
      image: "https://images.pexels.com/photos/775030/pexels-photo-775030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
      background: "bg-accent"
    }
  ];
  
  return (
    <section id="offers" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Special Offers</h2>
        
        <div className="bg-gradient-to-r from-primary to-secondary p-6 md:p-8 rounded-2xl text-white mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">Limited Time Offers</h3>
              <p className="opacity-90">Don't miss out on our special deals before they expire!</p>
            </div>
            
            <div className="flex items-center gap-4">
              <Clock className="w-8 h-8 animate-pulse" />
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="text-2xl font-bold">{timeLeft.days}</div>
                  <div className="text-xs">Days</div>
                </div>
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="text-2xl font-bold">{timeLeft.hours}</div>
                  <div className="text-xs">Hours</div>
                </div>
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="text-2xl font-bold">{timeLeft.minutes}</div>
                  <div className="text-xs">Mins</div>
                </div>
                <div className="bg-white/20 rounded-lg p-2">
                  <div className="text-2xl font-bold">{timeLeft.seconds}</div>
                  <div className="text-xs">Secs</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <div 
              key={index} 
              className="rounded-xl overflow-hidden shadow-lg group hover:shadow-xl transition-shadow"
            >
              <div className="relative h-48">
                <img 
                  src={offer.image} 
                  alt={offer.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className={`absolute top-4 right-4 ${offer.background} text-white py-1 px-3 rounded-full font-semibold`}>
                  {offer.discount || offer.price}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{offer.title}</h3>
                <p className="text-gray-600 mb-4">{offer.description}</p>
                <a 
                  href="#order" 
                  className="inline-block btn btn-sm btn-primary py-2"
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;