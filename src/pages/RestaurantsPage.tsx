import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Restaurant, fetchRestaurants } from '../services/api';
import RestaurantCard from '../components/restaurant/RestaurantCard';
import { FilterIcon, Search } from 'lucide-react';

const RestaurantsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearchQuery = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [priceFilter, setPriceFilter] = useState<string[]>([]);
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const data = await fetchRestaurants(searchQuery, selectedCategory);
        
        // Apply price filter
        let filteredData = data;
        if (priceFilter.length > 0) {
          filteredData = filteredData.filter(restaurant => 
            priceFilter.includes(restaurant.priceRange)
          );
        }
        
        // Apply rating filter
        if (ratingFilter !== null) {
          filteredData = filteredData.filter(restaurant => 
            restaurant.rating >= ratingFilter
          );
        }
        
        setRestaurants(filteredData);
      } catch (error) {
        console.error('Error fetching restaurants:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchQuery, selectedCategory, priceFilter, ratingFilter]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Update URL search params
    const newSearchParams = new URLSearchParams(searchParams);
    if (searchQuery) {
      newSearchParams.set('search', searchQuery);
    } else {
      newSearchParams.delete('search');
    }
    setSearchParams(newSearchParams);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    
    // Update URL search params
    const newSearchParams = new URLSearchParams(searchParams);
    if (category) {
      newSearchParams.set('category', category);
    } else {
      newSearchParams.delete('category');
    }
    setSearchParams(newSearchParams);
  };

  const handlePriceFilterChange = (price: string) => {
    setPriceFilter(prev => {
      if (prev.includes(price)) {
        return prev.filter(p => p !== price);
      } else {
        return [...prev, price];
      }
    });
  };

  const handleRatingFilterChange = (rating: number) => {
    setRatingFilter(prev => prev === rating ? null : rating);
  };

  const resetFilters = () => {
    setPriceFilter([]);
    setRatingFilter(null);
  };

  const categories = [
    { id: '', name: 'All' },
    { id: 'pizza', name: 'Pizza' },
    { id: 'burger', name: 'Burgers' },
    { id: 'sushi', name: 'Sushi' },
    { id: 'chinese', name: 'Chinese' },
    { id: 'indian', name: 'Indian' },
    { id: 'dessert', name: 'Desserts' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Restaurants</h1>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters sidebar (desktop) */}
          <div className="hidden md:block w-64 bg-white p-4 rounded-lg shadow-md h-fit">
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-3">Categories</h3>
              <div className="space-y-2">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={`block w-full text-left px-3 py-2 rounded-md ${
                      selectedCategory === category.id
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-3">Price Range</h3>
              <div className="space-y-2">
                {['$', '$$', '$$$'].map(price => (
                  <label key={price} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={priceFilter.includes(price)}
                      onChange={() => handlePriceFilterChange(price)}
                      className="h-4 w-4 text-primary-500 focus:ring-primary-400 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-gray-700">{price}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-semibold text-lg mb-3">Rating</h3>
              <div className="space-y-2">
                {[4, 3, 2].map(rating => (
                  <label key={rating} className="flex items-center">
                    <input
                      type="checkbox"
                      checked={ratingFilter === rating}
                      onChange={() => handleRatingFilterChange(rating)}
                      className="h-4 w-4 text-primary-500 focus:ring-primary-400 border-gray-300 rounded"
                    />
                    <span className="ml-2 text-gray-700">{rating}+ Stars</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button
              onClick={resetFilters}
              className="w-full py-2 text-gray-600 hover:text-primary-500"
            >
              Reset Filters
            </button>
          </div>
          
          {/* Main content */}
          <div className="flex-1">
            {/* Search and filter bar */}
            <div className="mb-6 flex flex-col md:flex-row gap-4">
              <form onSubmit={handleSearch} className="flex-1">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search restaurants or cuisines..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full py-3 pl-10 pr-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                  <Search className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                </div>
              </form>
              
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="md:hidden flex items-center justify-center px-4 py-3 bg-white border border-gray-300 rounded-lg"
              >
                <FilterIcon className="h-5 w-5 mr-2 text-gray-500" />
                Filters
              </button>
            </div>
            
            {/* Mobile filters */}
            {showFilters && (
              <div className="md:hidden bg-white p-4 rounded-lg shadow-md mb-6">
                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-3">Categories</h3>
                  <div className="flex flex-wrap gap-2">
                    {categories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => handleCategoryChange(category.id)}
                        className={`px-3 py-1 rounded-full border ${
                          selectedCategory === category.id
                            ? 'bg-primary-100 border-primary-500 text-primary-700'
                            : 'border-gray-300 text-gray-700'
                        }`}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-3">Price Range</h3>
                  <div className="flex gap-3">
                    {['$', '$$', '$$$'].map(price => (
                      <label key={price} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={priceFilter.includes(price)}
                          onChange={() => handlePriceFilterChange(price)}
                          className="h-4 w-4 text-primary-500 focus:ring-primary-400 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-gray-700">{price}</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <div className="mb-4">
                  <h3 className="font-semibold text-lg mb-3">Rating</h3>
                  <div className="flex gap-4">
                    {[4, 3, 2].map(rating => (
                      <label key={rating} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={ratingFilter === rating}
                          onChange={() => handleRatingFilterChange(rating)}
                          className="h-4 w-4 text-primary-500 focus:ring-primary-400 border-gray-300 rounded"
                        />
                        <span className="ml-2 text-gray-700">{rating}+</span>
                      </label>
                    ))}
                  </div>
                </div>
                
                <button
                  onClick={resetFilters}
                  className="w-full py-2 text-gray-600 hover:text-primary-500"
                >
                  Reset Filters
                </button>
              </div>
            )}
            
            {/* Results */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-gray-200 rounded-lg h-72 animate-pulse"></div>
                ))}
              </div>
            ) : restaurants.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map(restaurant => (
                  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-xl text-gray-600">
                  No restaurants found matching your criteria.
                </p>
                <button
                  onClick={resetFilters}
                  className="mt-4 text-primary-500 hover:text-primary-600"
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestaurantsPage;