import React, { useState, useEffect } from 'react';
import { PlusCircle, Heart, Star, Clock, Leaf, Award, Info, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../types';
import { Product } from '../types/database';

interface MenuCardProps {
  item: MenuItem;
  delay: number;
  viewMode?: 'grid' | 'list';
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onAddToCart?: (product: Product, quantity: number) => void;
  cartQuantity?: number;
}

const MenuCard: React.FC<MenuCardProps> = ({ 
  item, 
  delay, 
  viewMode = 'grid',
  isFavorite = false,
  onToggleFavorite,
  onAddToCart,
  cartQuantity = 0
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [quantity, setQuantity] = useState(1);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delay * 1000);
    
    return () => clearTimeout(timer);
  }, [delay]);

  const handleAddToCart = () => {
    if (onAddToCart) {
      const product: Product = {
        ...item,
        available: true
      };
      onAddToCart(product, quantity);
      setQuantity(1); // Reset quantity after adding
    }
  };
  // Simulate rating and additional data
  const rating = 4 + Math.random();
  const reviewCount = Math.floor(Math.random() * 200) + 50;
  const prepTime = Math.floor(Math.random() * 10) + 5;
  const isOrganic = Math.random() > 0.5;
  const isPopular = item.id <= 3;

  const badges = [];
  if (isOrganic) badges.push({ icon: Leaf, text: 'Organic', color: 'bg-green-100 text-green-800' });
  if (isPopular) badges.push({ icon: Award, text: 'Popular', color: 'bg-yellow-100 text-yellow-800' });
  if (prepTime <= 7) badges.push({ icon: Clock, text: 'Quick', color: 'bg-blue-100 text-blue-800' });

  if (viewMode === 'list') {
    return (
      <div 
        className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col md:flex-row">
          <div className="relative md:w-64 h-48 md:h-auto">
            <img 
              src={item.image} 
              alt={item.name} 
              className={`w-full h-full object-cover transition-transform duration-500 ${
                isHovered ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className="absolute top-3 right-3 flex gap-2">
              {badges.slice(0, 2).map((badge, index) => (
                <span key={index} className={`${badge.color} px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1`}>
                  <badge.icon className="w-3 h-3" />
                  {badge.text}
                </span>
              ))}
            </div>
            <button
              onClick={onToggleFavorite}
              className={`absolute top-3 left-3 p-2 rounded-full transition-all duration-300 ${
                isFavorite 
                  ? 'bg-red-500 text-white' 
                  : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500'
              }`}
            >
              <PlusCircle className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex-1 p-6">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">{item.name}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(rating) 
                            ? 'text-yellow-400 fill-current' 
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600">
                    {rating.toFixed(1)} ({reviewCount} reviews)
                  </span>
                </div>
              </div>
              <span className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</span>
            </div>
            
            <p className="text-gray-600 mb-4 line-clamp-2">{item.description}</p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {prepTime} min
                </span>
                <div className="flex gap-1">
                  {badges.map((badge, index) => (
                    <span key={index} className={`${badge.color} px-2 py-1 rounded-full text-xs font-medium`}>
                      {badge.text}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowDetails(true)}
                  className="p-2 text-gray-600 hover:text-primary transition-colors"
                >
                  <Info className="w-5 h-5" />
                </button>
                <button 
                  onClick={handleAddToCart}
                  className="btn btn-primary flex items-center gap-2 relative"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                  {cartQuantity > 0 && (
                    <span className="absolute -top-2 -right-2 bg-secondary text-brown text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                      {cartQuantity}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div 
        className={`menu-item group transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative overflow-hidden rounded-t-2xl">
          <img 
            src={item.image} 
            alt={item.name} 
            className={`w-full h-48 object-cover transition-all duration-500 ${
              isHovered ? 'scale-110' : 'scale-100'
            }`}
          />
          
          {/* Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center justify-between text-white">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(rating) 
                          ? 'text-yellow-400 fill-current' 
                          : 'text-white/50'
                      }`}
                    />
                  ))}
                  <span className="text-sm ml-1">{rating.toFixed(1)}</span>
                </div>
                <span className="text-sm flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {prepTime}min
                </span>
              </div>
            </div>
          </div>

          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-1">
            {badges.slice(0, 2).map((badge, index) => (
              <span key={index} className={`${badge.color} px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1`}>
                <badge.icon className="w-3 h-3" />
                {badge.text}
              </span>
            ))}
          </div>

          {/* Favorite Button */}
          <button
            onClick={onToggleFavorite}
            className={`absolute top-3 left-3 p-2 rounded-full transition-all duration-300 ${
              isFavorite 
                ? 'bg-red-500 text-white scale-110' 
                : 'bg-white/80 text-gray-600 hover:bg-white hover:text-red-500 hover:scale-110'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>

          {/* Quick Actions */}
          <div className={`absolute bottom-3 right-3 flex gap-2 transition-all duration-300 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}>
            <button
              onClick={() => setShowDetails(true)}
              className="p-2 bg-white/90 text-gray-700 rounded-full hover:bg-white transition-colors"
            >
              <Info className="w-4 h-4" />
            </button>
          </div>
        </div>
        
        <div className="p-4 bg-white rounded-b-2xl">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-900 line-clamp-1">{item.name}</h3>
            <span className="text-lg font-bold text-primary">${item.price.toFixed(2)}</span>
          </div>
          
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">{item.description}</p>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3 h-3 ${
                    i < Math.floor(rating) 
                      ? 'text-yellow-400 fill-current' 
                      : 'text-gray-300'
                  }`}
                />
              ))}
              <span className="text-xs text-gray-500 ml-1">({reviewCount})</span>
            </div>
            <span className="text-xs text-gray-500 capitalize">{item.category}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                -
              </button>
              <span className="w-8 text-center font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors"
              >
                +
              </button>
            </div>
            
            <button 
              onClick={handleAddToCart}
              className="btn btn-primary py-2 px-4 text-sm flex items-center gap-2 relative"
            >
              <PlusCircle className="w-4 h-4" />
              Add to Cart
              {cartQuantity > 0 && (
                <span className="absolute -top-1 -right-1 bg-secondary text-brown text-xs w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {cartQuantity}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
      
      {/* Enhanced Details Modal */}
      {showDetails && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setShowDetails(false)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors"
              >
                ×
              </button>
              <div className="absolute top-4 left-4 flex gap-2">
                {badges.map((badge, index) => (
                  <span key={index} className={`${badge.color} px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1`}>
                    <badge.icon className="w-3 h-3" />
                    {badge.text}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{item.name}</h3>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(rating) 
                              ? 'text-yellow-400 fill-current' 
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      {rating.toFixed(1)} ({reviewCount} reviews)
                    </span>
                  </div>
                </div>
                <span className="text-2xl font-bold text-primary">${item.price.toFixed(2)}</span>
              </div>
              
              <p className="text-gray-700 mb-6">{item.description}</p>
              
              {item.ingredients && (
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">Ingredients:</h4>
                  <p className="text-gray-600">{item.ingredients}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Prep Time</span>
                  </div>
                  <span className="text-gray-600">{prepTime} minutes</span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-1">
                    <Award className="w-4 h-4 text-gray-500" />
                    <span className="font-medium">Category</span>
                  </div>
                  <span className="text-gray-600 capitalize">{item.category}</span>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t">
                <button
                  onClick={onToggleFavorite}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isFavorite 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                  {isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                
                <button 
                  onClick={handleAddToCart}
                  className="btn btn-primary py-2 px-6 flex items-center gap-2"
                >
                  <ShoppingCart className="w-4 h-4" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MenuCard;