import { MenuItem } from '../types';

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Classic Vanilla',
    description: 'Creamy classic vanilla ice cream made with Madagascar vanilla beans and organic cream. A timeless favorite that never goes out of style.',
    price: 3.99,
    image: 'https://images.pexels.com/photos/1352278/pexels-photo-1352278.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'icecream',
    ingredients: 'Organic cream, milk, sugar, egg yolks, Madagascar vanilla beans, natural stabilizers'
  },
  {
    id: 2,
    name: 'Chocolate Fudge',
    description: 'Decadent chocolate ice cream made with Belgian cocoa, featuring rich fudge swirls and premium chocolate chunks.',
    price: 4.49,
    image: 'https://images.pexels.com/photos/3625371/pexels-photo-3625371.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'icecream',
    ingredients: 'Organic cream, milk, sugar, Belgian cocoa powder, dark chocolate chunks, fudge swirl, egg yolks'
  },
  {
    id: 3,
    name: 'Strawberry Delight',
    description: 'Fresh strawberry ice cream made with locally sourced strawberries, featuring real fruit pieces in every bite.',
    price: 4.29,
    image: 'https://images.pexels.com/photos/1352281/pexels-photo-1352281.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'icecream',
    ingredients: 'Organic cream, milk, sugar, egg yolks, fresh strawberries, natural strawberry flavor, fruit pieces'
  },
  {
    id: 10,
    name: 'Pistachio Dream',
    description: 'Luxurious pistachio ice cream made with imported Sicilian pistachios, creating a rich and nutty flavor profile.',
    price: 5.49,
    image: 'https://images.pexels.com/photos/4110256/pexels-photo-4110256.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'icecream',
    ingredients: 'Organic cream, milk, sugar, egg yolks, Sicilian pistachios, natural pistachio extract'
  },
  {
    id: 11,
    name: 'Cookies & Cream',
    description: 'Classic vanilla ice cream loaded with crushed chocolate sandwich cookies for the perfect sweet treat.',
    price: 4.79,
    image: 'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'icecream',
    ingredients: 'Organic cream, milk, sugar, egg yolks, vanilla extract, chocolate sandwich cookies'
  },
  {
    id: 4,
    name: 'Watermelon Refresher',
    description: 'Fresh-pressed watermelon juice with a refreshing hint of mint. Perfect for hot summer days.',
    price: 5.99,
    image: 'https://images.pexels.com/photos/1337825/pexels-photo-1337825.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'juice',
    ingredients: 'Fresh watermelon, fresh mint leaves, filtered water, organic honey (optional), lime juice'
  },
  {
    id: 5,
    name: 'Orange Sunshine',
    description: 'Freshly squeezed orange juice from Valencia oranges, packed with vitamin C and natural sweetness.',
    price: 4.99,
    image: 'https://images.pexels.com/photos/158053/fresh-orange-juice-squeezed-refreshing-citrus-158053.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'juice',
    ingredients: 'Fresh Valencia oranges, natural pulp'
  },
  {
    id: 6,
    name: 'Green Detox',
    description: 'A nutritious and refreshing blend of organic kale, cucumber, green apple, and celery. Perfect for detox.',
    price: 6.49,
    image: 'https://images.pexels.com/photos/1346347/pexels-photo-1346347.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'juice',
    ingredients: 'Organic kale, cucumber, green apple, celery, fresh ginger, lemon juice, filtered water'
  },
  {
    id: 12,
    name: 'Carrot Ginger Boost',
    description: 'Energizing carrot juice with fresh ginger and a touch of turmeric for natural wellness benefits.',
    price: 5.79,
    image: 'https://images.pexels.com/photos/1435735/pexels-photo-1435735.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'juice',
    ingredients: 'Fresh carrots, ginger root, turmeric, orange juice, filtered water'
  },
  {
    id: 7,
    name: 'Berry Blast Smoothie',
    description: 'Antioxidant-rich mixed berry smoothie with banana and creamy almond milk. Naturally sweetened with honey.',
    price: 6.99,
    image: 'https://images.pexels.com/photos/1132558/pexels-photo-1132558.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'smoothie',
    ingredients: 'Mixed berries (strawberry, blueberry, raspberry, blackberry), banana, almond milk, organic honey, chia seeds'
  },
  {
    id: 8,
    name: 'Tropical Paradise',
    description: 'Transport yourself to the tropics with this mango, pineapple, and coconut smoothie. Tastes like vacation in a glass.',
    price: 7.49,
    image: 'https://images.pexels.com/photos/2087878/pexels-photo-2087878.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'smoothie',
    ingredients: 'Fresh mango, pineapple, banana, coconut milk, coconut flakes, chia seeds, lime juice'
  },
  {
    id: 9,
    name: 'Protein Power',
    description: 'Post-workout favorite! Banana, natural peanut butter, and chocolate protein powder for muscle recovery.',
    price: 7.99,
    image: 'https://images.pexels.com/photos/3727250/pexels-photo-3727250.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'smoothie',
    ingredients: 'Banana, natural peanut butter, almond milk, chocolate whey protein powder, organic honey, oats'
  },
  {
    id: 13,
    name: 'Green Goddess',
    description: 'Nutrient-packed green smoothie with spinach, avocado, and tropical fruits for a healthy energy boost.',
    price: 7.29,
    image: 'https://images.pexels.com/photos/1092730/pexels-photo-1092730.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'smoothie',
    ingredients: 'Fresh spinach, avocado, mango, pineapple, coconut water, lime juice, mint'
  },
  {
    id: 14,
    name: 'Chocolate Peanut Butter',
    description: 'Indulgent smoothie combining rich chocolate, creamy peanut butter, and banana for the ultimate treat.',
    price: 7.79,
    image: 'https://images.pexels.com/photos/4551832/pexels-photo-4551832.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    category: 'smoothie',
    ingredients: 'Banana, natural peanut butter, cocoa powder, almond milk, dates, vanilla extract'
  }
];