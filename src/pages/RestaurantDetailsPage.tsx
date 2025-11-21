import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchRestaurantById, fetchMenuItems, Restaurant } from '../services/api';
import { MenuItem } from '../contexts/CartContext';
import { Star, Clock, DollarSign, MapPin, Phone, Utensils } from 'lucide-react';
import FoodItemCard from '../components/food/FoodItemCard';
import { motion } from 'framer-motion';

const RestaurantDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      
      setLoading(true);
      try {
        const [restaurantData, menuData] = await Promise.all([
          fetchRestaurantById(id),
          fetchMenuItems(id)
        ]);
        
        setRestaurant(restaurantData || null);
        setMenuItems(menuData || []);
      } catch (error) {
        console.error('Error fetching restaurant details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="container mx-auto">
          <div className="h-64 bg-gray-200 animate-pulse rounded-lg mb-8"></div>
          <div className="h-8 bg-gray-200 animate-pulse rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-gray-200 animate-pulse rounded w-1/2 mb-8"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="bg-gray-200 rounded-lg h-60 animate-pulse"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="container mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Restaurant not found</h2>
          <p className="text-gray-600 mb-8">
            The restaurant you're looking for doesn't exist or has been removed.
          </p>
          <a 
            href="/restaurants" 
            className="inline-block bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
          >
            Browse Restaurants
          </a>
        </div>
      </div>
    );
  }

  // Group menu items by category (for demo, we'll use simple categories)
  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'popular', name: 'Popular Items' },
    { id: 'appetizer', name: 'Appetizers' },
    { id: 'main', name: 'Main Course' },
    { id: 'dessert', name: 'Desserts' },
    { id: 'beverage', name: 'Beverages' },
  ];

  // Filter menu items based on selected category
  const filteredMenuItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter((item, index) => {
        // For demo purposes, we'll assign categories based on index
        const itemCategories = {
          0: 'popular',
          1: 'main',
          2: 'main',
          3: 'appetizer',
        };
        return itemCategories[index % 4 as keyof typeof itemCategories] === activeCategory;
      });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Restaurant Header/Banner */}
      <div 
        className="relative h-64 md:h-80 bg-cover bg-center"
        style={{ backgroundImage: `url(${restaurant.image})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-70"></div>
        <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">{restaurant.name}</h1>
            <p className="text-white text-opacity-90 mb-3">{restaurant.cuisine}</p>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-white">
              <div className="flex items-center">
                <Star className="h-5 w-5 text-yellow-400 mr-1" />
                <span>{restaurant.rating}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-1" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center">
                <DollarSign className="h-5 w-5 mr-1" />
                <span>{restaurant.priceRange}</span>
              </div>
              {!restaurant.isOpen && (
                <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm">
                  Closed
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4">Restaurant Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start">
              <MapPin className="h-5 w-5 text-gray-500 mt-0.5 mr-2 flex-shrink-0" />
              <span className="text-gray-700">{restaurant.address}</span>
            </div>
            <div className="flex items-center">
              <Phone className="h-5 w-5 text-gray-500 mr-2 flex-shrink-0" />
              <span className="text-gray-700">(555) 123-4567</span>
            </div>
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-gray-500 mr-2 flex-shrink-0" />
              <span className="text-gray-700">Hours: 10:00 AM - 10:00 PM</span>
            </div>
            <div className="flex items-center">
              <Utensils className="h-5 w-5 text-gray-500 mr-2 flex-shrink-0" />
              <span className="text-gray-700">Delivery, Takeout</span>
            </div>
          </div>
        </div>
        
        {/* Category navigation */}
        <div className="mb-6 overflow-x-auto">
          <div className="flex space-x-2 pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full whitespace-nowrap ${
                  activeCategory === category.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
        
        {/* Menu items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenuItems.map(item => (
            <FoodItemCard key={item.id} item={item} />
          ))}
        </div>
        
        {filteredMenuItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No items available in this category.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RestaurantDetailsPage;