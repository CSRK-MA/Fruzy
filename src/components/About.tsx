import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Our Story</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <div className="order-2 md:order-1">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">How Fruzy Began</h3>
            <p className="mb-6 text-gray-700 text-large leading-relaxed">
              Fruzy was born in 2018 from a simple idea: create the most delicious treats using only real, fresh ingredients. 
              Our founder, Lisa, was frustrated by artificial flavors and colors in most ice creams and juices.
            </p>
            <p className="mb-6 text-gray-700 text-large leading-relaxed">
              Starting with just a small cart at the local farmers market, Fruzy quickly gained popularity for our 
              commitment to natural ingredients and unique flavor combinations.
            </p>
            <div className="bg-gradient-to-r from-secondary/20 to-accent/20 p-8 rounded-2xl border-l-4 border-secondary shadow-lg">
              <h4 className="text-xl font-bold text-brown mb-3">Our Promise</h4>
              <p className="text-brown text-large leading-relaxed">
                <strong>100% Real Fruits – 100% Real Happiness</strong> - We never use artificial flavors, 
                colors, or preservatives in any of our products.
              </p>
            </div>
          </div>
          
          <div className="order-1 md:order-2 rounded-2xl overflow-hidden shadow-xl">
            <img 
              src="/img/5.png" 
              alt="Fruzy team making ice cream" 
              className="w-full h-96 object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">

            <h3 className="text-xl font-bold text-primary mb-4">Real Ingredients</h3>
            <p className="text-gray-700 leading-relaxed">
              We source our fruits from local organic farms. Every flavor is made from scratch in small batches.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">

            <h3 className="text-xl font-bold text-primary mb-4">Handcrafted Daily</h3>
            <p className="text-gray-700 leading-relaxed">
              Our chefs prepare fresh batches every morning. Nothing sits overnight – freshness guaranteed.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105">

            <h3 className="text-xl font-bold text-primary mb-4">Unique Flavors</h3>
            <p className="text-gray-700 leading-relaxed">
              We love experimenting with unexpected combinations while honoring classic favorites.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;