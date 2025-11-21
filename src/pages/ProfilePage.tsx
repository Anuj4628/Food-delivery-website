import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchUserOrders, Order } from '../services/api';
import { motion } from 'framer-motion';
import { Settings, LogOut, ShoppingBag, Clock, User as UserIcon, MapPin, Phone, CreditCard } from 'lucide-react';
import { format } from 'date-fns';

const ProfilePage = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('orders');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        setLoading(true);
        const orderData = await fetchUserOrders();
        setOrders(orderData);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAuthenticated, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM d, yyyy • h:mm a');
    } catch {
      return dateString;
    }
  };

  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <div className="md:w-1/4">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mr-4">
                  <UserIcon className="h-8 w-8 text-primary-500" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">{user.name}</h2>
                  <p className="text-gray-600">{user.email}</p>
                </div>
              </div>
              
              <nav className="space-y-1">
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg ${
                    activeTab === 'orders' 
                      ? 'bg-primary-50 text-primary-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <ShoppingBag className="h-5 w-5 mr-3" />
                  Order History
                </button>
                
                <button
                  onClick={() => setActiveTab('account')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg ${
                    activeTab === 'account' 
                      ? 'bg-primary-50 text-primary-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <UserIcon className="h-5 w-5 mr-3" />
                  Account Details
                </button>
                
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center px-4 py-3 rounded-lg ${
                    activeTab === 'settings' 
                      ? 'bg-primary-50 text-primary-600' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Settings className="h-5 w-5 mr-3" />
                  Settings
                </button>
                
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center px-4 py-3 rounded-lg text-red-500 hover:bg-red-50"
                >
                  <LogOut className="h-5 w-5 mr-3" />
                  Logout
                </button>
              </nav>
            </div>
          </div>
          
          {/* Main Content */}
          <div className="md:w-3/4">
            {/* Order History */}
            {activeTab === 'orders' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Order History</h1>
                
                {loading ? (
                  <div className="space-y-4">
                    {[1, 2].map(i => (
                      <div key={i} className="bg-gray-200 h-32 rounded-lg animate-pulse"></div>
                    ))}
                  </div>
                ) : orders.length > 0 ? (
                  <div className="space-y-4">
                    {orders.map(order => (
                      <motion.div
                        key={order.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white rounded-lg shadow-md overflow-hidden"
                      >
                        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
                          <div>
                            <h3 className="font-semibold">{order.restaurantName}</h3>
                            <p className="text-sm text-gray-500">{formatDate(order.createdAt)}</p>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="font-bold">${order.totalAmount.toFixed(2)}</span>
                            <span className={`text-sm px-2 py-0.5 rounded-full ${
                              order.status === 'delivered' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-blue-100 text-blue-800'
                            }`}>
                              {order.status.replace('_', ' ').charAt(0).toUpperCase() + order.status.replace('_', ' ').slice(1)}
                            </span>
                          </div>
                        </div>
                        <div className="p-4">
                          <ul className="space-y-2 mb-4">
                            {order.items.map(item => (
                              <li key={item.id} className="flex justify-between text-gray-700">
                                <span>{item.quantity}x {item.name}</span>
                                <span>${(item.price * item.quantity).toFixed(2)}</span>
                              </li>
                            ))}
                          </ul>
                          
                          <a 
                            href={`/orders/${order.id}/track`} 
                            className="text-primary-500 hover:text-primary-600 text-sm font-medium"
                          >
                            View Order Details
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-lg shadow-md p-8 text-center">
                    <ShoppingBag className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                    <h2 className="text-xl font-bold mb-2">No orders yet</h2>
                    <p className="text-gray-600 mb-6">
                      You haven't placed any orders yet. Start exploring restaurants!
                    </p>
                    <a 
                      href="/restaurants" 
                      className="inline-block bg-primary-500 text-white px-6 py-3 rounded-lg hover:bg-primary-600 transition-colors"
                    >
                      Browse Restaurants
                    </a>
                  </div>
                )}
              </div>
            )}
            
            {/* Account Details */}
            {activeTab === 'account' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Account Details</h1>
                
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          defaultValue={user.name}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          defaultValue={user.email}
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          defaultValue="(555) 123-4567"
                          className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <button
                        type="submit"
                        className="bg-primary-500 hover:bg-primary-600 text-white py-3 px-6 rounded-lg transition-colors"
                      >
                        Save Changes
                      </button>
                    </div>
                  </form>
                </div>
                
                <h2 className="text-xl font-bold mb-4">Addresses</h2>
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <div className="border border-gray-200 rounded-lg p-4 mb-4 relative">
                    <span className="absolute top-4 right-4 bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded">
                      Default
                    </span>
                    <div className="flex items-start mb-2">
                      <MapPin className="h-5 w-5 text-gray-500 mt-1 mr-3" />
                      <div>
                        <h3 className="font-semibold">Home</h3>
                        <p className="text-gray-700">123 Main Street, Apt 4B</p>
                        <p className="text-gray-700">New York, NY 10001</p>
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-4">
                      <button className="text-primary-500 hover:text-primary-600 text-sm">Edit</button>
                      <button className="text-red-500 hover:text-red-600 text-sm">Delete</button>
                    </div>
                  </div>
                  
                  <button className="text-primary-500 hover:text-primary-600 font-medium">
                    + Add New Address
                  </button>
                </div>
                
                <h2 className="text-xl font-bold mb-4">Payment Methods</h2>
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="border border-gray-200 rounded-lg p-4 mb-4 relative">
                    <span className="absolute top-4 right-4 bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded">
                      Default
                    </span>
                    <div className="flex items-center mb-2">
                      <CreditCard className="h-5 w-5 text-gray-500 mr-3" />
                      <div>
                        <h3 className="font-semibold">Visa ending in 1234</h3>
                        <p className="text-gray-700">Expires 04/2025</p>
                      </div>
                    </div>
                    <div className="flex space-x-4 mt-4">
                      <button className="text-primary-500 hover:text-primary-600 text-sm">Edit</button>
                      <button className="text-red-500 hover:text-red-600 text-sm">Delete</button>
                    </div>
                  </div>
                  
                  <button className="text-primary-500 hover:text-primary-600 font-medium">
                    + Add New Payment Method
                  </button>
                </div>
              </div>
            )}
            
            {/* Settings */}
            {activeTab === 'settings' && (
              <div>
                <h1 className="text-2xl font-bold mb-6">Settings</h1>
                
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <h2 className="text-xl font-semibold mb-4">Notifications</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Email Notifications</h3>
                        <p className="text-sm text-gray-600">Receive order updates and promotions via email</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">SMS Notifications</h3>
                        <p className="text-sm text-gray-600">Receive order updates via text message</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Push Notifications</h3>
                        <p className="text-sm text-gray-600">Receive real-time updates in the app</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <h2 className="text-xl font-semibold mb-4">Privacy</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Share Order History</h3>
                        <p className="text-sm text-gray-600">Allow restaurants to see your past orders</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                      </label>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-medium">Location Tracking</h3>
                        <p className="text-sm text-gray-600">Allow location tracking for better delivery service</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-xl font-semibold mb-4">Account Security</h2>
                  <button className="bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg transition-colors mb-4">
                    Change Password
                  </button>
                  
                  <div className="pt-4 mt-4 border-t border-gray-200">
                    <button className="text-red-500 hover:text-red-600">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;