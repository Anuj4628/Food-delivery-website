import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import { MenuItem, useCart } from '../../contexts/CartContext';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

interface FoodItemCardProps {
  item: MenuItem;
  showRestaurantName?: boolean;
}

const FoodItemCard = ({ item, showRestaurantName = false }: FoodItemCardProps) => {
  const { addItem } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = () => {
    addItem(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-md overflow-hidden"
      whileHover={{ y: -5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-36 object-cover"
        />
        <motion.div 
          className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <button
            onClick={handleAddToCart}
            className="bg-primary-500 hover:bg-primary-600 text-white p-2 rounded-full transition-colors"
          >
            <PlusCircle className="h-6 w-6" />
          </button>
        </motion.div>
      </div>
      <div className="p-3">
        <h3 className="font-medium text-gray-900 line-clamp-1">{item.name}</h3>
        {showRestaurantName && (
          <p className="text-gray-500 text-sm line-clamp-1 mt-1">{item.restaurantName}</p>
        )}
        <div className="flex justify-between items-center mt-2">
          <span className="font-bold text-gray-900">${item.price.toFixed(2)}</span>
          <button
            onClick={handleAddToCart}
            className="text-primary-500 hover:text-primary-600 transition-colors md:hidden"
          >
            <PlusCircle className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default FoodItemCard;