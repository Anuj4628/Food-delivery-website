import { Link } from 'react-router-dom';
import { Star, Clock, DollarSign } from 'lucide-react';
import { Restaurant } from '../../services/api';
import { motion } from 'framer-motion';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({ restaurant }: RestaurantCardProps) => {
  const {
    id,
    name,
    cuisine,
    rating,
    deliveryTime,
    priceRange,
    image,
    isOpen
  } = restaurant;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <Link to={`/restaurants/${id}`} className="block">
        <div className="relative">
          <img 
            src={image} 
            alt={name} 
            className="w-full h-48 object-cover"
          />
          {!isOpen && (
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
              <span className="bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-medium">
                Currently Closed
              </span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{name}</h3>
          <p className="text-gray-600 text-sm mb-3">{cuisine}</p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm">
              <div className="flex items-center text-yellow-500 mr-3">
                <Star className="h-4 w-4 fill-current mr-1" />
                <span className="font-medium">{rating}</span>
              </div>
              <div className="flex items-center text-gray-500 mr-3">
                <Clock className="h-4 w-4 mr-1" />
                <span>{deliveryTime}</span>
              </div>
              <div className="flex items-center text-gray-500">
                <DollarSign className="h-4 w-4 mr-0.5" />
                <span>{priceRange}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default RestaurantCard;