import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  category: string;
}

const galleryImages: GalleryImage[] = [
  {
    id: 1,
    src: 'https://images.pexels.com/photos/1625235/pexels-photo-1625235.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Variety of colorful ice cream scoops',
    category: 'icecream'
  },
  {
    id: 2,
    src: 'https://images.pexels.com/photos/1847815/pexels-photo-1847815.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Assorted ice cream flavors',
    category: 'icecream'
  },
  {
    id: 3,
    
    src: 'https://images.pexels.com/photos/27584438/pexels-photo-27584438.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Fresh orange juice being poured',
    category: 'juice'
  },
  {
    id: 4,
    src: 'https://images.pexels.com/photos/5108030/pexels-photo-5108030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Chef preparing fresh fruit',
    category: 'behind'
  },
  {
    id: 5,
    src: 'https://images.pexels.com/photos/3631/summer-dessert-sweet-ice-cream.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Ice cream cones with toppings',
    category: 'icecream'
  },
  {
    id: 6,
    src: 'https://images.pexels.com/photos/96974/pexels-photo-96974.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Fresh watermelon juice',
    category: 'juice'
  },
  {
    id: 7,
    src: 'https://images.pexels.com/photos/775030/pexels-photo-775030.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Banana smoothie with cinnamon',
    category: 'smoothie'
  },
  {
    id: 8,
    src: 'https://images.pexels.com/photos/25749399/pexels-photo-25749399.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Customer enjoying ice cream',
    category: 'behind'
  },
  {
    id: 9,
    src: 'https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    alt: 'Berry smoothie with mint garnish',
    category: 'smoothie'
  }
];

const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [visibleImages, setVisibleImages] = useState<GalleryImage[]>([]);
  
  const categories = [
    { id: 'all', label: 'All Images' },
    { id: 'icecream', label: 'Ice Cream' },
    { id: 'juice', label: 'Juices' },
    { id: 'smoothie', label: 'Smoothies' },
    { id: 'behind', label: 'Behind the Scenes' }
  ];
  
  useEffect(() => {
    // Filter images based on selected category
    const filteredImages = selectedCategory === 'all'
      ? galleryImages
      : galleryImages.filter(img => img.category === selectedCategory);
    
    setVisibleImages(filteredImages);
  }, [selectedCategory]);
  
  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title">Gallery</h2>
        
        <div className="flex justify-center flex-wrap gap-2 mb-10">
          {categories.map(category => (
            <button
              key={category.id}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setSelectedCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {visibleImages.map((image, index) => (
            <div 
              key={image.id} 
              className="overflow-hidden rounded-xl shadow-md cursor-pointer group"
              onClick={() => setSelectedImage(image)}
              style={{ 
                transitionDelay: `${index * 50}ms`,
                animation: 'fadeIn 0.5s ease-in-out forwards'
              }}
            >
              <div className="aspect-w-3 aspect-h-2 relative">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="text-white text-center">
                    <p className="bg-primary/70 px-3 py-1 rounded-full inline-block">View Image</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Lightbox */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-[90vh] w-full">
              <button 
                className="absolute top-4 right-4 text-white hover:text-primary"
                aria-label="Close lightbox"
              >
                <X className="w-8 h-8" />
              </button>
              
              <img 
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-contain"
                onClick={(e) => e.stopPropagation()}
              />
              
              <p className="text-white text-center mt-4">{selectedImage.alt}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;