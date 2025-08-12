import React, { useState, useEffect } from 'react';
import { useOrders } from '../hooks/useOrders';
import { OrderItem, Product } from '../types/database';
import { menuItems } from '../data/menuData';
import ProductCard from './customer/ProductCard';
import Cart from './customer/Cart';
import Invoice from './Invoice';
import { ShoppingCart } from 'lucide-react';

interface OrderSectionProps {
  initialCartItems?: OrderItem[];
  onCartUpdate?: (items: OrderItem[]) => void;
}

const OrderSection: React.FC<OrderSectionProps> = ({ 
  initialCartItems = [], 
  onCartUpdate 
}) => {
  const { createOrder } = useOrders();
  const [cartItems, setCartItems] = useState<OrderItem[]>(initialCartItems);
  const [showCart, setShowCart] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [showInvoice, setShowInvoice] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const [total, setTotal] = useState(0);
  
  // Convert menu items to products with availability
  const products: Product[] = menuItems.map(item => ({
    ...item,
    available: true
  }));
  
  const categories = [
    { id: 'all', label: 'All Items' },
    { id: 'icecream', label: 'Ice Creams' },
    { id: 'juice', label: 'Juices' },
    { id: 'smoothie', label: 'Smoothies' }
  ];
  
  const filteredProducts = activeCategory === 'all' 
    ? products 
    : products.filter(product => product.category === activeCategory);
  
  // Calculate total whenever order items change
  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => {
      return sum + (item.price * item.quantity);
    }, 0);
    setTotal(newTotal);
    
    // Update parent component's cart state
    if (onCartUpdate) {
      onCartUpdate(cartItems);
    }
  }, [cartItems]);

  // Update local cart when initialCartItems changes
  useEffect(() => {
    setCartItems(initialCartItems);
  }, [initialCartItems]);
  
  const handleAddToCart = (product: Product, quantity: number) => {
    const existingItemIndex = cartItems.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += quantity;
      setCartItems(updatedItems);
    } else {
      setCartItems([
        ...cartItems,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity,
          category: product.category,
          image: product.image
        }
      ]);
    }
    
    // Auto-open cart when item is added
    setShowCart(true);
  };
  
  const handleUpdateQuantity = (id: number, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity } : item
    ));
  };
  
  const handleRemoveItem = (id: number) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };
  
  const handleClearCart = () => {
    setCartItems([]);
  };
  
  const getCartQuantity = (productId: number) => {
    const item = cartItems.find(item => item.id === productId);
    return item ? item.quantity : 0;
  };
  
  const handlePlaceOrder = async (checkoutData: any) => {
    setIsSubmitting(true);
    
    // Generate reference number
    const timestamp = Date.now().toString().slice(-6);
    const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');
    const referenceNumber = `FRZ${timestamp}${random}`;
    
    const newOrderData = {
      reference_number: referenceNumber,
      customer_name: checkoutData.customerName,
      customer_phone: checkoutData.phone,
      customer_address: checkoutData.address,
      items: checkoutData.items,
      total_amount: checkoutData.total,
      status: 'pending' as const
    };
    
    const result = await createOrder(newOrderData);
    
    if (result.error) {
      alert('Failed to place order. Please try again.');
      setIsSubmitting(false);
      return;
    }
    
    // Set order data for invoice
    setOrderData({
      customer: {
        name: checkoutData.customerName,
        phone: checkoutData.phone,
        address: checkoutData.address,
      },
      items: checkoutData.items,
      total: checkoutData.total,
      orderDate: new Date().toLocaleDateString(),
      orderTime: new Date().toLocaleTimeString(),
      orderId: referenceNumber
    });
    
    // Clear cart and close cart modal
    setCartItems([]);
    setShowCart(false);
    setIsSubmitting(false);
    setOrderSuccess(true);
    
    // Show invoice after a brief delay
    setTimeout(() => {
      setShowInvoice(true);
    }, 1000);
  };
  
  const closeInvoice = () => {
    setShowInvoice(false);
    setOrderData(null);
    setOrderSuccess(false);
  };
  
  return (
    <section id="order" className="py-16 md:py-24 bg-cream">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="section-title mb-0">Order Now</h2>
          
          <button
            onClick={() => setShowCart(true)}
            className="relative bg-primary text-white px-4 py-2 rounded-full hover:bg-primary/90 transition-colors flex items-center gap-2"
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Cart</span>
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-secondary text-brown text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
        
        {/* Category Filter */}
        <div className="flex justify-center flex-wrap gap-2 mb-8">
          {categories.map(category => (
            <button
              key={category.id}
              className={`px-5 py-2 rounded-full font-medium transition-all ${
                activeCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              onClick={() => setActiveCategory(category.id)}
            >
              {category.label}
            </button>
          ))}
        </div>
        
        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              cartQuantity={getCartQuantity(product.id)}
            />
          ))}
        </div>
        
        {/* Cart Summary (Optional - can be shown when cart has items) */}
        {cartItems.length > 0 && (
          <div className="text-center mb-8">
            <div className="bg-white rounded-xl shadow-md p-4 max-w-md mx-auto">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">
                  {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in cart
                </span>
                <span className="font-bold text-primary text-lg">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                onClick={() => setShowCart(true)}
                className="mt-3 w-full btn btn-primary"
              >
                View Cart & Checkout
              </button>
            </div>
          </div>
        )}
        
        {/* Order Success Message */}
        {orderSuccess && !showInvoice && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-40 p-4">
            <div className="bg-white rounded-2xl p-8 text-center max-w-md">
              <div className="text-green-500 text-6xl mb-4">✓</div>
              <h3 className="text-xl font-bold mb-2">Order Placed Successfully!</h3>
              <p className="text-gray-600 mb-4">Your order has been received and is being prepared.</p>
              <div className="flex gap-3">
                <button 
                  onClick={() => setOrderSuccess(false)} 
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Continue Shopping
                </button>
                <button 
                  onClick={() => setShowInvoice(true)} 
                  className="flex-1 btn btn-primary"
                >
                  View Invoice
                </button>
              </div>
            </div>
          </div>
        )}
        
        {/* Enhanced Cart Modal */}
        <Cart
          isOpen={showCart}
          onClose={() => setShowCart(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          total={total}
          onPlaceOrder={handlePlaceOrder}
          isSubmitting={isSubmitting}
        />
        
        {/* Invoice Modal */}
        {showInvoice && orderData && (
          <Invoice orderData={orderData} onClose={closeInvoice} />
        )}
      </div>
    </section>
  );
};

export default OrderSection;