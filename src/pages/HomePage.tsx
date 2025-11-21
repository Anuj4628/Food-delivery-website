import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, Clock, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { fetchFeaturedRestaurants, fetchRecentlyViewedRestaurants, fetchRecommendedItems } from '../services/api';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import FoodItemCard from '../components/food/FoodItemCard';

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredRestaurants, setFeaturedRestaurants] = useState([]);
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [featuredData, recentData, recommendedData] = await Promise.all([
          fetchFeaturedRestaurants(),
          fetchRecentlyViewedRestaurants(),
          fetchRecommendedItems()
        ]);
        
        setFeaturedRestaurants(featuredData);
        setRecentlyViewed(recentData);
        setRecommendations(recommendedData);
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/restaurants?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const foodCategories = [
    { id: 'pizza', name: 'Pizza', image: 'https://images.pexels.com/photos/2608049/pexels-photo-2608049.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 'burger', name: 'Burgers', image: 'https://images.pexels.com/photos/2983101/pexels-photo-2983101.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 'sushi', name: 'Sushi', image: 'https://images.pexels.com/photos/2323398/pexels-photo-2323398.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 'chinese', name: 'Chinese', image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 'indian', name: 'Indian', image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=150' },
    { id: 'dessert', name: 'Desserts', image: 'https://images.pexels.com/photos/3631/food-dessert-sweet-organic.jpg?auto=compress&cs=tinysrgb&w=150' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] bg-gradient-to-r from-gray-900 to-gray-800 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden opacity-30">
          <img 
            src="https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=1200" 
            alt="Food background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Delicious food delivered to your doorstep
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              Order from your favorite restaurants with just a few clicks
            </p>
            <form onSubmit={handleSearch} className="relative max-w-xl">
              <input
                type="text"
                placeholder="Search for food or restaurants..."
                className="w-full py-4 pl-12 pr-4 rounded-lg text-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-4 top-4 h-6 w-6 text-gray-500" />
              <button
                type="submit"
                className="absolute right-3 top-3 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-md transition-colors"
              >
                Search
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Food Categories */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8">Popular Categories</h2>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {foodCategories.map((category) => (
              <Link 
                key={category.id}
                to={`/restaurants?category=${category.id}`}
                className="bg-white rounded-lg p-2 shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="aspect-square rounded-lg overflow-hidden mb-2">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-center font-medium text-gray-800">{category.name}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold">Featured Restaurants</h2>
            <Link to="/restaurants" className="text-primary-500 hover:text-primary-600 flex items-center">
              View All <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-gray-200 rounded-lg h-72 animate-pulse"></div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {featuredRestaurants.map((restaurant) => (
                <RestaurantCard key={restaurant.id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Recently Viewed & Recommended */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          {recentlyViewed.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <Clock className="mr-2 h-5 w-5 text-gray-600" />
                <h2 className="text-2xl font-bold">Recently Viewed</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {recentlyViewed.map((restaurant) => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            </div>
          )}
          
          {recommendations.length > 0 && (
            <div>
              <div className="flex items-center mb-6">
                <Sparkles className="mr-2 h-5 w-5 text-accent-500" />
                <h2 className="text-2xl font-bold">Recommended For You</h2>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                {recommendations.map((item) => (
                  <FoodItemCard key={item.id} item={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* App Promotion */}
      <section className="py-16 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2 mb-8 md:mb-0">
              <h2 className="text-3xl font-bold mb-4">Download Our App</h2>
              <p className="text-lg mb-6 text-white text-opacity-90">
                Get exclusive deals and faster ordering with our mobile app
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#" className="bg-black px-6 py-3 rounded-lg flex items-center hover:bg-gray-900 transition-colors">
                  <svg className="h-8 w-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.6,12.9c0,0.2,0,0.4,0,0.6c0,2.4-1.3,4.1-3.2,4.1c-0.9,0-1.7-0.4-2.4-1.1c-0.7,0.7-1.4,1.1-2.4,1.1 c-1.9,0-3.2-1.7-3.2-4.1c0-2.4,1.3-4.1,3.2-4.1c0.9,0,1.7,0.4,2.4,1.1c0.7-0.7,1.4-1.1,2.4-1.1C16.3,8.8,17.6,10.5,17.6,12.9z M8.4,12.9c0,1.8,0.8,3.1,2,3.1c0.7,0,1.3-0.4,1.8-1c-0.3-0.5-0.4-1.3-0.4-2.1c0-0.8,0.2-1.6,0.4-2.1c-0.5-0.6-1.1-1-1.8-1 C9.2,9.8,8.4,11.1,8.4,12.9z M12,11.9c0.3-0.5,0.6-1,1.1-1.3c0.4-0.3,0.9-0.4,1.4-0.4c1.2,0,2,1.3,2,3.1c0,1.8-0.8,3.1-2,3.1 c-0.5,0-1-0.1-1.4-0.4c-0.5-0.3-0.8-0.8-1.1-1.3C12,14.1,12,11.9,12,11.9z"/>
                  </svg>
                  <div>
                    <div className="text-xs">Download on the</div>
                    <div className="text-xl font-semibold">App Store</div>
                  </div>
                </a>
                <a href="#" className="bg-black px-6 py-3 rounded-lg flex items-center hover:bg-gray-900 transition-colors">
                  <svg className="h-8 w-8 mr-3" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.9,5.1L16,7.1V7c-2.8,0-5.5,0-5.5,0S7.8,7,5,7v0.1L3.1,5.1C1.4,6.9,0.3,9.1,0,11.5h24 C23.7,9.1,22.6,6.9,17.9,5.1z M0,12.5c0.3,2.4,1.4,4.6,3.1,6.4L5,16.9V17c2.8,0,5.5,0,5.5,0s2.7,0,5.5,0v-0.1l1.9,2 c1.7-1.8,2.8-4,3.1-6.4H0z"/>
                  </svg>
                  <div>
                    <div className="text-xs">GET IT ON</div>
                    <div className="text-xl font-semibold">Google Play</div>
                  </div>
                </a>
              </div>
            </div>
            <div className="md:w-1/3">
              <img 
                src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=400" 
                alt="Mobile app" 
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;