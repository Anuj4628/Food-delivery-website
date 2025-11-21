import { MenuItem } from '../contexts/CartContext';

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  priceRange: string;
  image: string;
  address: string;
  isOpen: boolean;
}

const mockRestaurants: Restaurant[] = [
  {
    id: '1',
    name: 'Taj Palace',
    cuisine: 'North Indian, Mughlai',
    rating: 4.5,
    deliveryTime: '30-40 min',
    priceRange: '₹₹',
    image: 'https://images.pexels.com/photos/958545/pexels-photo-958545.jpeg?auto=compress&cs=tinysrgb&w=500',
    address: '123 MG Road, Bangalore',
    isOpen: true
  },
  {
    id: '2',
    name: 'Dosa Paradise',
    cuisine: 'South Indian',
    rating: 4.3,
    deliveryTime: '20-30 min',
    priceRange: '₹',
    image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=500',
    address: '456 Brigade Road, Bangalore',
    isOpen: true
  },
  {
    id: '3',
    name: 'Milano Pizza',
    cuisine: 'Italian, Pizza',
    rating: 4.2,
    deliveryTime: '35-45 min',
    priceRange: '₹₹',
    image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=500',
    address: '789 Indiranagar, Bangalore',
    isOpen: true
  },
  {
    id: '4',
    name: 'Dragon House',
    cuisine: 'Chinese, Asian',
    rating: 4.1,
    deliveryTime: '25-35 min',
    priceRange: '₹₹',
    image: 'https://images.pexels.com/photos/955137/pexels-photo-955137.jpeg?auto=compress&cs=tinysrgb&w=500',
    address: '321 Koramangala, Bangalore',
    isOpen: true
  },
  {
    id: '5',
    name: 'Sweet Tooth',
    cuisine: 'Desserts, Ice Cream',
    rating: 4.4,
    deliveryTime: '20-30 min',
    priceRange: '₹₹',
    image: 'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=500',
    address: '654 JP Nagar, Bangalore',
    isOpen: true
  },
  {
    id: '6',
    name: 'Quick Bites',
    cuisine: 'Fast Food, Snacks',
    rating: 4.0,
    deliveryTime: '15-25 min',
    priceRange: '₹',
    image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=500',
    address: '987 HSR Layout, Bangalore',
    isOpen: true
  }
];

const mockMenuItems: { [key: string]: MenuItem[] } = {
  '1': [
    {
      id: '1-1',
      name: 'Chicken Biryani',
      description: 'Aromatic basmati rice cooked with tender chicken pieces and special spices',
      price: 180,
      image: 'https://images.pexels.com/photos/1624487/pexels-photo-1624487.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '1',
      restaurantName: 'Taj Palace'
    },
    {
      id: '1-2',
      name: 'Paneer Butter Masala',
      description: 'Cottage cheese cubes in rich, creamy tomato gravy',
      price: 180,
      image: 'https://images.pexels.com/photos/3926135/pexels-photo-3926135.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '1',
      restaurantName: 'Taj Palace'
    },
    {
      id: '1-3',
      name: 'Dal Makhani',
      description: 'Creamy black lentils cooked overnight with butter and cream',
      price: 150,
      image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '1',
      restaurantName: 'Taj Palace'
    },
    {
      id: '1-4',
      name: 'Butter Naan',
      description: 'Soft Indian bread brushed with butter',
      price: 30,
      image: 'https://images.pexels.com/photos/2474658/pexels-photo-2474658.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '1',
      restaurantName: 'Taj Palace'
    }
  ],
  '2': [
    {
      id: '2-1',
      name: 'Masala Dosa',
      description: 'Crispy rice crepe served with potato filling, sambar and chutneys',
      price: 120,
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '2',
      restaurantName: 'Dosa Paradise'
    },
    {
      id: '2-2',
      name: 'Idli Sambar',
      description: 'Steamed rice cakes served with sambar and chutneys',
      price: 70,
      image: 'https://images.pexels.com/photos/4331489/pexels-photo-4331489.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '2',
      restaurantName: 'Dosa Paradise'
    },
    {
      id: '2-3',
      name: 'Rava Dosa',
      description: 'Crispy semolina crepe served with potato filling and chutneys',
      price: 130,
      image: 'https://images.pexels.com/photos/5560761/pexels-photo-5560761.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '2',
      restaurantName: 'Dosa Paradise'
    }
  ],
  '3': [
    {
      id: '3-1',
      name: 'Margherita Pizza',
      description: 'Classic pizza with tomato sauce, mozzarella, and basil',
      price: 220,
      image: 'https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '3',
      restaurantName: 'Milano Pizza'
    },
    {
      id: '3-2',
      name: 'Penne Arrabbiata',
      description: 'Penne pasta in spicy tomato sauce',
      price: 230,
      image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '3',
      restaurantName: 'Milano Pizza'
    }
  ],
  '4': [
    {
      id: '4-1',
      name: 'Veg Fried Rice',
      description: 'Chinese style fried rice with mixed vegetables',
      price: 120,
      image: 'https://images.pexels.com/photos/723198/pexels-photo-723198.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '4',
      restaurantName: 'Dragon House'
    },
    {
      id: '4-2',
      name: 'Hakka Noodles',
      description: 'Stir-fried noodles with vegetables in Chinese style',
      price: 130,
      image: 'https://images.pexels.com/photos/1087906/pexels-photo-1087906.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '4',
      restaurantName: 'Dragon House'
    }
  ],
  '5': [
    {
      id: '5-1',
      name: 'Gulab Jamun',
      description: 'Deep-fried milk solids soaked in sugar syrup',
      price: 80,
      image: 'https://images.pexels.com/photos/3026808/pexels-photo-3026808.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '5',
      restaurantName: 'Sweet Tooth'
    },
    {
      id: '5-2',
      name: 'Death by Chocolate',
      description: 'Rich chocolate cake with chocolate sauce and ice cream',
      price: 180,
      image: 'https://images.pexels.com/photos/132694/pexels-photo-132694.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '5',
      restaurantName: 'Sweet Tooth'
    }
  ],
  '6': [
    {
      id: '6-1',
      name: 'Chicken Burger',
      description: 'Grilled chicken patty with lettuce, tomato, and special sauce',
      price: 180,
      image: 'https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '6',
      restaurantName: 'Quick Bites'
    },
    {
      id: '6-2',
      name: 'French Fries',
      description: 'Crispy golden potato fries',
      price: 90,
      image: 'https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=300',
      restaurantId: '6',
      restaurantName: 'Quick Bites'
    }
  ]
};

// Mock API functions with artificial delay to simulate network requests
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const fetchRestaurants = async (searchQuery?: string, category?: string) => {
  await delay(800);
  
  let restaurants = [...mockRestaurants];
  
  if (searchQuery) {
    const query = searchQuery.toLowerCase();
    restaurants = restaurants.filter(
      restaurant => 
        restaurant.name.toLowerCase().includes(query) || 
        restaurant.cuisine.toLowerCase().includes(query)
    );
  }
  
  if (category) {
    const cuisineMap: { [key: string]: string } = {
      'pizza': 'Pizza',
      'burger': 'Burger',
      'sushi': 'Sushi',
      'chinese': 'Chinese',
      'indian': 'Indian',
      'dessert': 'Dessert'
    };
    
    if (cuisineMap[category]) {
      restaurants = restaurants.filter(
        restaurant => restaurant.cuisine.includes(cuisineMap[category])
      );
    }
  }
  
  return restaurants;
};

export const fetchRestaurantById = async (id: string) => {
  await delay(500);
  return mockRestaurants.find(restaurant => restaurant.id === id);
};

export const fetchMenuItems = async (restaurantId: string) => {
  await delay(700);
  return mockMenuItems[restaurantId] || [];
};

export const fetchFeaturedRestaurants = async () => {
  await delay(600);
  // Return 4 random restaurants as featured
  const shuffled = [...mockRestaurants].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 4);
};

export const fetchRecentlyViewedRestaurants = async () => {
  await delay(500);
  // For demo purposes, return 2 random restaurants as recently viewed
  const shuffled = [...mockRestaurants].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 2);
};

export const fetchRecommendedItems = async () => {
  await delay(700);
  // Combine menu items from all restaurants and select 6 random ones
  const allItems = Object.values(mockMenuItems).flat();
  const shuffled = [...allItems].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 6);
};

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'out_for_delivery' | 'delivered';
  deliveryAddress: string;
  createdAt: string;
  estimatedDeliveryTime: string;
}

export const createOrder = async (orderData: Omit<Order, 'id' | 'status' | 'createdAt' | 'estimatedDeliveryTime'>) => {
  await delay(1000);
  
  const now = new Date();
  const estimatedDeliveryTime = new Date(now.getTime() + 30 * 60000); // 30 minutes from now
  
  const newOrder: Order = {
    id: `order-${Date.now()}`,
    ...orderData,
    status: 'confirmed',
    createdAt: now.toISOString(),
    estimatedDeliveryTime: estimatedDeliveryTime.toISOString()
  };
  
  return newOrder;
};

export const fetchOrderById = async (orderId: string) => {
  await delay(500);
  
  // Mock order for demo
  const mockOrder: Order = {
    id: orderId,
    restaurantId: '1',
    restaurantName: 'Taj Palace',
    items: [
      {
        id: '1-1',
        name: 'Chicken Biryani',
        price: 180,
        quantity: 2
      },
      {
        id: '1-3',
        name: 'Dal Makhani',
        price: 150,
        quantity: 1
      }
    ],
    totalAmount: 510,
    status: 'preparing',
    deliveryAddress: '123 Home Street, Apt 4B, City',
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    estimatedDeliveryTime: new Date(Date.now() + 15 * 60000).toISOString()
  };
  
  return mockOrder;
};

export const fetchUserOrders = async () => {
  await delay(800);
  
  // Mock order history for demo
  const mockOrders: Order[] = [
    {
      id: `order-${Date.now() - 86400000}`,
      restaurantId: '2',
      restaurantName: 'Dosa Paradise',
      items: [
        {
          id: '2-1',
          name: 'Masala Dosa',
          price: 120,
          quantity: 2
        },
        {
          id: '2-2',
          name: 'Idli Sambar',
          price: 70,
          quantity: 1
        }
      ],
      totalAmount: 310,
      status: 'delivered',
      deliveryAddress: '123 Home Street, Apt 4B, City',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      estimatedDeliveryTime: new Date(Date.now() - 86400000 + 40 * 60000).toISOString()
    },
    {
      id: `order-${Date.now() - 172800000}`,
      restaurantId: '1',
      restaurantName: 'Taj Palace',
      items: [
        {
          id: '1-1',
          name: 'Chicken Biryani',
          price: 180,
          quantity: 1
        },
        {
          id: '1-2',
          name: 'Paneer Butter Masala',
          price: 180,
          quantity: 1
        }
      ],
      totalAmount: 360,
      status: 'delivered',
      deliveryAddress: '123 Home Street, Apt 4B, City',
      createdAt: new Date(Date.now() - 172800000).toISOString(),
      estimatedDeliveryTime: new Date(Date.now() - 172800000 + 35 * 60000).toISOString()
    }
  ];
  
  return mockOrders;
};