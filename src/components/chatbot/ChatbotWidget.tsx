import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hi there! 👋 How can I help you today with your food order?',
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (inputValue.trim() === '') return;
    
    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    
    // Simulate bot thinking
    setTimeout(() => {
      // Add bot response based on simple keyword matching
      const userText = inputValue.toLowerCase();
      let botResponse = '';
      
      if (userText.includes('hello') || userText.includes('hi')) {
        botResponse = 'Hello! How can I assist you with your food order today?';
      } else if (userText.includes('menu') || userText.includes('food')) {
        botResponse = 'You can browse our restaurant menus by clicking on any restaurant card on the homepage or restaurants page!';
      } else if (userText.includes('payment') || userText.includes('pay')) {
        botResponse = 'We accept credit cards, debit cards, and digital wallets like Apple Pay and Google Pay.';
      } else if (userText.includes('delivery') || userText.includes('time')) {
        botResponse = 'Delivery times vary by restaurant, but you can see the estimated delivery time on each restaurant page.';
      } else if (userText.includes('cancel') || userText.includes('order')) {
        botResponse = 'To cancel an order, please go to your profile page and find the order you wish to cancel. You can only cancel orders that haven\'t been prepared yet.';
      } else {
        botResponse = 'I\'m not sure I understand. Could you please rephrase your question? You can ask about menus, delivery times, payment methods, or order status.';
      }
      
      const botMessage: Message = {
        id: Date.now().toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      {/* Chat toggle button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-primary-500 text-white p-4 rounded-full shadow-lg hover:bg-primary-600 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-300 z-50"
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-lg shadow-xl overflow-hidden z-50 flex flex-col"
            style={{ height: '60vh', maxHeight: '500px' }}
          >
            {/* Header */}
            <div className="bg-primary-500 text-white p-4 flex items-center">
              <Bot className="h-6 w-6 mr-2" />
              <h3 className="font-semibold">FoodDash Assistant</h3>
            </div>

            {/* Messages container */}
            <div className="flex-1 p-4 overflow-y-auto">
              {messages.map(message => (
                <div
                  key={message.id}
                  className={`mb-4 flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  <div
                    className={`rounded-lg p-3 max-w-[80%] ${
                      message.isBot
                        ? 'bg-gray-100 text-gray-800'
                        : 'bg-primary-500 text-white'
                    }`}
                  >
                    <p>{message.text}</p>
                    <span className="text-xs opacity-70 block mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="border-t border-gray-200 p-3 flex">
              <input
                type="text"
                value={inputValue}
                onChange={e => setInputValue(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 p-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              <button
                type="submit"
                className="bg-primary-500 text-white p-2 rounded-r-md hover:bg-primary-600 transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotWidget;