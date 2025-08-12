import React, { useState, useEffect, useMemo } from 'react';
import { Search, Filter, Star, Heart, Clock, Leaf, Award, ChefHat } from 'lucide-react';
import MenuCard from './MenuCard';
import { menuItems } from '../data/menuData';
import { MenuItem } from '../types';
import { Product, OrderItem } from '../types/database';

interface MenuProps {
  onAddToCart?: (product: Product, quantity: number) => void;
  cartItems?: OrderItem[];
}

const Menu: React.FC<MenuProps> = ({ onAddToCart, cartItems = [] }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'name' | 'price' | 'rating' | 'popular'>('name');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20]);
  const [showFilters, setShowFilters] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('fruzy_favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Save favorites to localStorage
  const toggleFavorite = (itemId: number) => {
    const newFavorites = favorites.includes(itemId)
      ? favorites.filter(id => id !== itemId)
      : [...favorites, itemId];
    
    setFavorites(newFavorites);
    localStorage.setItem('fruzy_favorites', JSON.stringify(newFavorites));
  };

  // Get cart quantity for a specific product
  const getCartQuantity = (productId: number) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };

  const categories = [
    { id: 'all', label: 'All Items', icon: ChefHat, count: menuItems.length },
    { id: 'icecream', label: 'Ice Creams', icon: '🍦', count: menuItems.filter(item => item.category === 'icecream').length },
    { id: 'juice', label: 'Fresh Juices', icon: '🥤', count: menuItems.filter(item => item.category === 'juice').length },
    { id: 'smoothie', label: 'Smoothies', icon: '🥤', count: menuItems.filter(item => item.category === 'smoothie').length },
    { id: 'favorites', label: 'Favorites', icon: Heart, count: favorites.length }
  ];

  // Enhanced filtering and sorting
  const filteredAndSortedItems = useMemo(() => {
    let filtered = [...menuItems];

    // Category filter
    if (activeCategory === 'favorites') {
      filtered = filtered.filter(item => favorites.includes(item.id));
    } else if (activeCategory !== 'all') {
      filtered = filtered.filter(item => item.category === activeCategory);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (item.ingredients && item.ingredients.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Price range filter
    filtered = filtered.filter(item => 
      item.price >= priceRange[0] && item.price <= priceRange[1]
    );

    // Sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price':
          return a.price - b.price;
        case 'name':
          return a.name.localeCompare(b.name);
        case 'rating':
          // Simulate rating data
          const ratingA = 4 + Math.random();
          const ratingB = 4 + Math.random();
          return ratingB - ratingA;
        case 'popular':
          // Simulate popularity based on id (lower id = more popular)
          return a.id - b.id;
        default:
          return 0;
      }
    });

    return filtered;
  }, [activeCategory, searchTerm, sortBy, priceRange, favorites]);

  if (isLoading) {
    return (
      <section id="menu" className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-200 rounded-lg w-64 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-200 rounded w-96 mx-auto"></div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 h-48 rounded-t-2xl"></div>
                <div className="bg-white p-4 rounded-b-2xl">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded w-24"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="menu" className="py-16 md:py-24 bg-gradient-to-b from-cream to-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="section-title">Our Delicious Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our handcrafted selection of premium ice creams, fresh juices, and nutritious smoothies. 
            All made with 100% natural ingredients and lots of love.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>

            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="rating">Sort by Rating</option>
              <option value="popular">Most Popular</option>
            </select>

            {/* View Mode */}
            <div className="flex bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-white shadow-sm' : 'text-gray-600'
                }`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-600'
                }`}
              >
                List
              </button>
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-colors ${
                showFilters ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <Filter className="w-5 h-5" />
              Filters
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Price Range: ${priceRange[0]} - ${priceRange[1]}
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                      className="flex-1"
                    />
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                      className="flex-1"
                    />
                  </div>
                </div>

                {/* Quick Filters */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Quick Filters</label>
                  <div className="flex flex-wrap gap-2">
                    <button className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm flex items-center gap-1">
                      <Leaf className="w-3 h-3" />
                      Organic
                    </button>
                    <button className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      Popular
                    </button>
                    <button className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Quick Prep
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Category Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white rounded-2xl shadow-lg p-2 flex flex-wrap gap-2">
            {categories.map(category => (
              <button
                key={category.id}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  activeCategory === category.id
                    ? 'bg-primary text-white shadow-lg transform scale-105'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
                onClick={() => setActiveCategory(category.id)}
              >
                {typeof category.icon === 'string' ? (
                  <span className="text-lg">{category.icon}</span>
                ) : (
                  <category.icon className="w-5 h-5" />
                )}
                <span>{category.label}</span>
                <span className="bg-white/20 text-xs px-2 py-1 rounded-full">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Info */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600">
            Showing {filteredAndSortedItems.length} of {menuItems.length} items
            {searchTerm && ` for "${searchTerm}"`}
          </p>
          {filteredAndSortedItems.length === 0 && searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-primary hover:text-primary/80 font-medium"
            >
              Clear search
            </button>
          )}
        </div>

        {/* Menu Items */}
        {filteredAndSortedItems.length > 0 ? (
          <div className={`grid gap-8 ${
            viewMode === 'grid' 
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
              : 'grid-cols-1 max-w-4xl mx-auto'
          }`}>
            {filteredAndSortedItems.map((item, index) => (
              <MenuCard 
                key={item.id}
                item={item}
                delay={index * 0.1}
                viewMode={viewMode}
                isFavorite={favorites.includes(item.id)}
                onToggleFavorite={() => toggleFavorite(item.id)}
                onAddToCart={onAddToCart}
                cartQuantity={getCartQuantity(item.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">No items found</h3>
            <p className="text-gray-600 mb-6">
              {searchTerm 
                ? `No items match "${searchTerm}". Try adjusting your search or filters.`
                : 'No items match your current filters. Try adjusting your criteria.'
              }
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
                setPriceRange([0, 20]);
              }}
              className="btn btn-primary"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Featured Section */}
        {activeCategory === 'all' && !searchTerm && (
          <div className="mt-16 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Chef's Recommendations</h3>
              <p className="text-gray-600">Hand-picked favorites by our expert chefs</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {menuItems.slice(0, 3).map((item) => (
                <div key={item.id} className="bg-white rounded-xl p-4 shadow-md">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <h4 className="font-semibold">{item.name}</h4>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                        ))}
                        <span className="text-xs text-gray-500 ml-1">4.9</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;