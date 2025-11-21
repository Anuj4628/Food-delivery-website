import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchOrderById, Order } from '../services/api';
import { motion } from 'framer-motion';
import { Clock, MapPin, Package, Truck, Check, ChevronRight, Phone, User, MessageSquare } from 'lucide-react';

const OrderTrackingPage = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [currentStep, setCurrentStep] = useState(2); // 0: confirmed, 1: preparing, 2: out_for_delivery, 3: delivered

  useEffect(() => {
    const fetchData = async () => {
      if (!id) return;
      
      try {
        setLoading(true);
        const orderData = await fetchOrderById(id);
        setOrder(orderData);
        
        // Set current step based on order status
        switch (orderData.status) {
          case 'confirmed':
            setCurrentStep(0);
            break;
          case 'preparing':
            setCurrentStep(1);
            break;
          case 'out_for_delivery':
            setCurrentStep(2);
            break;
          case 'delivered':
            setCurrentStep(3);
            break;
          default:
            setCurrentStep(0);
        }
        
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
    
    // For demo purposes, automatically update status every few seconds
    if (!loading && order && currentStep < 3) {
      const interval = setInterval(() => {
        setCurrentStep(prev => Math.min(prev + 1, 3));
      }, 15000); // Update every 15 seconds
      
      return () => clearInterval(interval);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="container mx-auto max-w-3xl">
          <div className="h-8 bg-gray-200 animate-pulse rounded w-1/2 mb-8"></div>
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="h-6 bg-gray-200 animate-pulse rounded w-1/4 mb-6"></div>
            <div className="space-y-4">
              <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded w-full"></div>
              <div className="h-4 bg-gray-200 animate-pulse rounded w-3/4"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold mb-4">Order not found</h2>
          <p className="text-gray-600 mb-8">
            The order you're looking for doesn't exist or has been removed.
          </p>
          <Link 
            to="/" 
            className="inline-block bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </div>
    );
  }

  // Format timestamp
  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Calculate remaining time
  const calculateRemainingTime = () => {
    const now = new Date();
    const estimatedDelivery = new Date(order.estimatedDeliveryTime);
    const diffMinutes = Math.floor((estimatedDelivery.getTime() - now.getTime()) / 60000);
    
    if (diffMinutes <= 0) {
      return 'Arriving any minute now';
    }
    
    return `${diffMinutes} minutes`;
  };

  const steps = [
    { id: 'confirmed', title: 'Order Confirmed', icon: Check },
    { id: 'preparing', title: 'Preparing', icon: Package },
    { id: 'out_for_delivery', title: 'Out for Delivery', icon: Truck },
    { id: 'delivered', title: 'Delivered', icon: Check },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="container mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">Track Your Order</h1>
        
        {/* Order Status */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Order Status</h2>
            <span className="text-gray-500">Order #{order.id.substring(0, 8)}</span>
          </div>
          
          {/* Stepper */}
          <div className="relative mb-8">
            <div className="absolute left-8 top-0 h-full w-1 bg-gray-200 z-0"></div>
            
            <div className="relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index <= currentStep;
                const isCompleted = index < currentStep;
                
                return (
                  <div key={step.id} className="flex items-start mb-8 last:mb-0">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-full flex items-center justify-center ${
                      isActive ? 'bg-primary-500 text-white' : 'bg-gray-200 text-gray-400'
                    }`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <div className="ml-4 flex-1">
                      <h3 className={`font-semibold ${isActive ? 'text-primary-700' : 'text-gray-500'}`}>
                        {step.title}
                      </h3>
                      <p className="text-gray-500">
                        {index === currentStep ? (
                          <span className="text-primary-500">In progress</span>
                        ) : isCompleted ? (
                          <span className="text-green-500">Completed</span>
                        ) : (
                          <span>Pending</span>
                        )}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* ETA */}
          <div className="bg-primary-50 rounded-lg p-4 flex items-center">
            <Clock className="h-8 w-8 text-primary-500 mr-3" />
            <div>
              <p className="text-gray-700">Estimated Time of Arrival</p>
              <p className="text-lg font-semibold">
                {currentStep === 3 ? 'Delivered' : calculateRemainingTime()}
              </p>
            </div>
          </div>
        </div>
        
        {/* Order Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-6">Order Details</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex items-start">
              <MapPin className="h-5 w-5 text-gray-500 mt-0.5 mr-3 flex-shrink-0" />
              <div>
                <p className="text-gray-700 font-medium">Delivery Address</p>
                <p className="text-gray-600">{order.deliveryAddress}</p>
              </div>
            </div>
            
            <div className="flex items-center">
              <Clock className="h-5 w-5 text-gray-500 mr-3 flex-shrink-0" />
              <div>
                <p className="text-gray-700 font-medium">Order Time</p>
                <p className="text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString()} at {formatTime(order.createdAt)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center">
              <Package className="h-5 w-5 text-gray-500 mr-3 flex-shrink-0" />
              <div>
                <p className="text-gray-700 font-medium">Order From</p>
                <p className="text-gray-600">{order.restaurantName}</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-4">
            <h3 className="font-semibold mb-3">Items</h3>
            <ul className="space-y-2">
              {order.items.map(item => (
                <li key={item.id} className="flex justify-between">
                  <span className="text-gray-700">{item.quantity}x {item.name}</span>
                  <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Delivery Person Info (only shown when out for delivery) */}
        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-lg shadow-md p-6 mb-6"
          >
            <h2 className="text-xl font-semibold mb-4">Delivery Partner</h2>
            <div className="flex items-center">
              <div className="w-14 h-14 bg-gray-200 rounded-full overflow-hidden mr-4">
                <User className="w-full h-full p-2 text-gray-500" />
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-lg">Michael Rodriguez</h3>
                <p className="text-gray-600">Delivery Partner</p>
              </div>
              <div className="flex space-x-3">
                <a href="tel:+1234567890" className="p-2 bg-primary-50 text-primary-500 rounded-full">
                  <Phone className="h-5 w-5" />
                </a>
                <button className="p-2 bg-primary-50 text-primary-500 rounded-full">
                  <MessageSquare className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
        
        {/* Support */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Need Help?</h2>
          <Link 
            to="/support" 
            className="flex justify-between items-center text-gray-700 hover:text-primary-600"
          >
            <span>Contact Support</span>
            <ChevronRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderTrackingPage;