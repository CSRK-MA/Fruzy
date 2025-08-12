import React, { useEffect, useState } from 'react';
import { ArrowRight, Star, Play, Sparkles, Zap, Heart } from 'lucide-react';

const Hero = () => {
  const [scrollY, setScrollY] = useState(0);
  const [loaded, setLoaded] = useState(false);
  
  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const floatingElements = [
    { emoji: '🍊', delay: '0s', duration: '6s' },
    { emoji: '🥭', delay: '1s', duration: '8s' },
    { emoji: '🍓', delay: '2s', duration: '7s' },
    { emoji: '🍌', delay: '0.5s', duration: '9s' },
    { emoji: '🍇', delay: '1.5s', duration: '5s' },
    { emoji: '🥝', delay: '3s', duration: '6s' }
  ];

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{
        backgroundImage:  `url(${process.env.PUBLIC_URL}/img/1.png)`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Animated Background Blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-96 h-96 bg-gradient-to-r from-orange-300 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-80 h-80 bg-gradient-to-r from-yellow-300 to-orange-400 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-1000"></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-gradient-to-r from-orange-400 to-red-400 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse delay-2000"></div>
      </div>

      {/* Floating Fruit Emojis */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingElements.map((fruit, index) => (
          <div
            key={index}
            className="absolute text-4xl animate-bounce"
            style={{
              left: `${10 + (index * 15)}%`,
              top: `${20 + (index * 10)}%`,
              animationDelay: fruit.delay,
              animationDuration: fruit.duration,
              opacity: 0.6
            }}
          >
            {fruit.emoji}
          </div>
        ))}
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-white/10"></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center w-full">
          
          {/* Left Content */}
          <div 
            className={`text-center lg:text-left transform transition-all duration-1000 ${
              loaded ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'
            }`}
          >

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black mb-4 sm:mb-6 leading-tight">
              <span className="bg-gradient-to-r from-yellow-300 to-white bg-clip-text text-transparent">
              Fruzy
              </span>
              <br />
              <span className="text-white/95 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light">
                Taste the{' '}
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-yellow-300 to-yellow-200 bg-clip-text text-transparent font-black">
                    Magic
                  </span>
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl text-white/90 mb-6 sm:mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0 px-4 sm:px-0">
              Crafted with love, served with joy. Our premium ice creams and fresh juices bring 
              the finest flavors directly to your taste buds.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-12 px-4 sm:px-0">
                <a
                href="#order"
                className="group relative bg-gradient-to-r from-pink-400 to-pink-500 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg shadow-2xl hover:shadow-orange-600/30 transform hover:scale-105 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto border border-orange-500 flex items-center justify-center"
                >
                Order Now
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2 group-hover:translate-x-2 transition-transform" />
                </a>
              
                <a
                href="#about"
                className="group bg-white/10 backdrop-blur-lg border border-white/20 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold text-base sm:text-lg hover:bg-white/20 transform hover:scale-105 transition-all duration-300 w-full sm:w-auto flex items-center justify-center"
                >
                <Play className="w-4 h-4 sm:w-5 sm:h-5 mr-2 group-hover:scale-110 transition-transform" />
                Watch Story
                </a>
            </div>

            {/* Quick Stats */}
            <div className="flex items-center justify-center lg:justify-start gap-4 sm:gap-8 text-center">
              <div>
                <div className="text-xl sm:text-2xl font-black text-white mb-1">50K+</div>
                <div className="text-xs sm:text-sm text-white/60 uppercase tracking-wide">Happy Customers</div>
              </div>
              <div className="w-px h-10 sm:h-12 bg-white/20"></div>
              <div>
                <div className="flex items-center justify-center mb-1">
                  <span className="text-xl sm:text-2xl font-black text-white">4.9</span>
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400 ml-1 fill-current" />
                </div>
                <div className="text-xs sm:text-sm text-white/60 uppercase tracking-wide">Rating</div>
              </div>
              <div className="w-px h-10 sm:h-12 bg-white/20"></div>
              <div>
                <div className="text-xl sm:text-2xl font-black text-white mb-1">15+</div>
                <div className="text-xs sm:text-sm text-white/60 uppercase tracking-wide">Awards</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div
            className={`relative order-first lg:order-last transform transition-all duration-1000 delay-300 ${
              loaded ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
            }`}
          >
            {/* Main Product Circle */}
            <div className="relative w-full max-w-sm sm:max-w-md lg:max-w-lg mx-auto">
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 mx-auto">
                

                {/* Rotating Ring */}
                <div
                  className="absolute inset-0 rounded-full border-2 sm:border-4 border-dashed border-white/50 animate-spin"
                  style={{ animationDuration: "20s" }}
                ></div>

                {/* Center Circle */}
                <div className="absolute inset-4 sm:inset-6 lg:inset-8 rounded-full bg-gradient-to-br from-white/50 to-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center">
                  <div className="text-center relative">
                    {/* Ice Cream & Juice Emoji Switcher */}
                    <EmojiSwitcher />
                    {/* Animated Text Switcher */}
                    <AnimatedTextSwitcher />
                    <div className="text-sm sm:text-base lg:text-lg text-white font-semibold mt-2">
                      Ice Cream & Juice
                    </div>
                  </div>
                </div>
                
                {/* Fixed Positioned Elements */}
                <div className="absolute inset-0 hidden sm:block">
                  {[
                    { icon: "🥤", angle: 0, color: "from-yellow-500 to-white" },
                    { icon: "🍊", angle: 72, color: "from-yellow-500 to-white" },
                    { icon: "🥭", angle: 144, color: "from-yellow-500 to-white" },
                    { icon: "🍓", angle: 216, color: "from-yellow-500 to-white" },
                    { icon: "🍇", angle: 288, color: "from-yellow-500 to-white" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="absolute w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-full flex items-center justify-center text-xl sm:text-2xl"
                      style={{
                        top: "50%",
                        left: "50%",
                        transform: `translate(-50%, -50%) rotate(${item.angle}deg) translateY(-190px) rotate(-${item.angle}deg)`,
                        background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
                      }}
                    >
                      <div
                        className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.color} opacity-30`}
                      ></div>
                      {/* Add spinning animation to the icon */}
                      <span className="relative z-10 animate-spin-slow">{item.icon}</span>
                    </div>
                  ))}
                </div>


              </div>
            </div>

            {/* Floating Cards */}

            {/* Top Left */}
            <div className="absolute top-4 sm:top-10 left-2 sm:-left-4 bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20 transform rotate-2 sm:rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-600 rounded-full animate-pulse"></div>
                <span className="text-white text-xs sm:text-sm font-medium">
                  Fresh Daily
                </span>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="absolute bottom-4 sm:bottom-20 right-2 sm:-right-4 bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20 transform -rotate-2 sm:-rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="flex items-center gap-2 sm:gap-3">
                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-600 fill-current animate-pulse" />
                <span className="text-white text-xs sm:text-sm font-medium">
                  Made with Love
                </span>
              </div>
            </div>

            {/* Top Right */}
            <div className="absolute top-0 sm:top-0 right-0 sm:-right-0 bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20 transform -rotate-0 sm:-rotate-0 hover:rotate-3 transition-transform duration-300">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-600 rounded-full animate-pulse"></div>
                <span className="text-white text-xs sm:text-sm font-medium">
                  100% Organic
                </span>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="absolute bottom-0 sm:bottom-0 left-0 sm:left-0 bg-white/10 backdrop-blur-lg rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-white/20 transform rotate-0 sm:rotate-0 hover:rotate-3 transition-transform duration-300">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-red-600 rounded-full animate-pulse"></div>
                <span className="text-white text-xs sm:text-sm font-medium">
                  Chilled & Fresh
                </span>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-16px);
          }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        /* Add slow spin animation */
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

const AnimatedTextSwitcher = () => {
  const [showPremium, setShowPremium] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setShowPremium((v) => !v), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-4 sm:h-5 lg:h-8 mb-1 sm:mb-2">
      <span
        className={`absolute left-0 right-0 top-0 transition-opacity duration-700 text-lg sm:text-xl lg:text-2xl font-extrabold 
          ${showPremium ? 'opacity-100' : 'opacity-0'} 
          bg-gradient-to-r from-yellow-200 via-yellow-200 to-yellow-300 bg-clip-text text-transparent drop-shadow-lg`}
      >
        Premium
      </span>
      <span
        className={`absolute left-0 right-0 top-0 transition-opacity duration-700 text-lg sm:text-xl lg:text-2xl font-bold 
          ${!showPremium ? 'opacity-100' : 'opacity-0'} 
          bg-gradient-to-r  from-yellow-300 via-yellow-200 to-yellow-400 bg-clip-text text-transparent drop-shadow-lg`}
      >
        Fresh
      </span>
    </div>
  );
};

const EmojiSwitcher = () => {
  const [showIceCream, setShowIceCream] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => setShowIceCream((v) => !v), 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="inline-block relative h-20 sm:h-24 lg:h-32 w-20 sm:w-24 lg:w-32 mb-2 sm:mb-4">
      {/* Ice Cream Emoji */}
      <div
        className={`absolute left-0 top-1/4 transform -translate-x-0 transition-opacity duration-1600 text-6xl sm:text-7xl lg:text-8xl ${
          showIceCream ? "opacity-100" : "opacity-0"
        } animate-float`}
        style={{ transitionProperty: "opacity" }}
      >
        🍦
      </div>
      {/* Juice Emoji */}
      <div
        className={`absolute left-0 top-1/4 transform -translate-x-0 transition-opacity duration-1600 text-6xl sm:text-7xl lg:text-8xl ${
          !showIceCream ? "opacity-100" : "opacity-0"
        } animate-float`}
        style={{ transitionProperty: "opacity" }}
      >
        🥤
      </div>
    </div>
  );
};

export default Hero;
