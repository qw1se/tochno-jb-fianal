import { useState, useEffect } from 'react';
import { Bell, CheckCircle, AlertCircle, Info, AlertTriangle, Trash2, Check, Search, Filter } from 'lucide-react';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import { useStore } from '../store/useStore';

interface NotificationItem {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// Generate initial notifications with many unread
const generateInitialNotifications = (isAdmin: boolean): NotificationItem[] => {
  if (isAdmin) {
    return [
      // Unread notifications (many)
      {
        id: '1',
        type: 'success',
        title: 'Order Completed',
        message: 'Order #1234 has been successfully completed and shipped.',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        read: false,
      },
      {
        id: '2',
        type: 'info',
        title: 'New User Registration',
        message: 'A new user has registered: john.doe@example.com',
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        read: false,
      },
      {
        id: '3',
        type: 'warning',
        title: 'Low Stock Alert',
        message: 'Product "Wireless Headphones" is running low on stock (5 items left).',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        read: false,
      },
      {
        id: '4',
        type: 'error',
        title: 'Payment Failed',
        message: 'Payment for order #5678 has failed. Customer needs to update payment method.',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        read: false,
      },
      {
        id: '5',
        type: 'success',
        title: 'Product Added',
        message: 'New product "Smart Watch Pro" has been added to the catalog.',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        read: false,
      },
      {
        id: '6',
        type: 'info',
        title: 'System Update',
        message: 'System maintenance scheduled for tonight at 2:00 AM.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        read: false,
      },
      {
        id: '7',
        type: 'success',
        title: 'Order Shipped',
        message: 'Order #9012 has been shipped and is on its way.',
        timestamp: new Date(Date.now() - 1000 * 60 * 90),
        read: false,
      },
      {
        id: '8',
        type: 'warning',
        title: 'Server Load High',
        message: 'Server CPU usage is above 80%. Consider scaling up.',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        read: false,
      },
      {
        id: '9',
        type: 'error',
        title: 'Database Backup Failed',
        message: 'Scheduled database backup failed. Check logs for details.',
        timestamp: new Date(Date.now() - 1000 * 60 * 150),
        read: false,
      },
      {
        id: '10',
        type: 'info',
        title: 'New Feature Request',
        message: 'User requested dark mode feature in settings.',
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        read: false,
      },
      {
        id: '11',
        type: 'success',
        title: 'Revenue Milestone',
        message: 'Congratulations! Monthly revenue exceeded $50,000.',
        timestamp: new Date(Date.now() - 1000 * 60 * 240),
        read: false,
      },
      {
        id: '12',
        type: 'warning',
        title: 'Unusual Activity',
        message: 'Multiple login attempts detected from IP 192.168.1.100.',
        timestamp: new Date(Date.now() - 1000 * 60 * 300),
        read: false,
      },
      {
        id: '13',
        type: 'info',
        title: 'Product Review Posted',
        message: 'User posted a 5-star review for "Gaming Laptop".',
        timestamp: new Date(Date.now() - 1000 * 60 * 360),
        read: false,
      },
      {
        id: '14',
        type: 'success',
        title: 'Refund Processed',
        message: 'Refund of $89.99 has been processed for order #3456.',
        timestamp: new Date(Date.now() - 1000 * 60 * 420),
        read: false,
      },
      {
        id: '15',
        type: 'error',
        title: 'Email Delivery Failed',
        message: 'Failed to send order confirmation email to customer@example.com.',
        timestamp: new Date(Date.now() - 1000 * 60 * 480),
        read: false,
      },
      // Read notifications
      {
        id: '16',
        type: 'info',
        title: 'User Updated Profile',
        message: 'User jane.smith@example.com updated their profile information.',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
        read: true,
      },
      {
        id: '17',
        type: 'success',
        title: 'Inventory Restocked',
        message: 'Successfully restocked 100 units of "USB Cable".',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25),
        read: true,
      },
      {
        id: '18',
        type: 'warning',
        title: 'API Rate Limit',
        message: 'Payment gateway API rate limit approaching (80% used).',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26),
        read: true,
      },
    ];
  } else {
    // User notifications
    return [
      // Unread notifications (many)
      {
        id: 'u1',
        type: 'success',
        title: '🎉 New Products Available!',
        message: 'Check out our latest collection of Wireless Headphones and Smart Watches!',
        timestamp: new Date(Date.now() - 1000 * 60 * 5),
        read: false,
      },
      {
        id: 'u2',
        type: 'warning',
        title: '⚡ Limited Stock Alert',
        message: 'Only 3 items left of "Premium Laptop Stand". Grab it before it\'s gone!',
        timestamp: new Date(Date.now() - 1000 * 60 * 10),
        read: false,
      },
      {
        id: 'u3',
        type: 'info',
        title: '🎁 Special Discount - 20% OFF',
        message: 'Use code SAVE20 at checkout for 20% off on all electronics this weekend!',
        timestamp: new Date(Date.now() - 1000 * 60 * 20),
        read: false,
      },
      {
        id: 'u4',
        type: 'success',
        title: '💰 Flash Sale Started!',
        message: 'Massive discounts on Gaming Laptops - up to 40% off for the next 24 hours!',
        timestamp: new Date(Date.now() - 1000 * 60 * 30),
        read: false,
      },
      {
        id: 'u5',
        type: 'info',
        title: '📦 New Arrival: Premium Accessories',
        message: 'Just added: Mechanical Keyboards, Gaming Mice, and RGB Lighting!',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        read: false,
      },
      {
        id: 'u6',
        type: 'warning',
        title: '⏰ Sale Ending Soon!',
        message: 'Only 6 hours left on our Summer Sale. Don\'t miss out on 30% off!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60),
        read: false,
      },
      {
        id: 'u7',
        type: 'success',
        title: '🆕 Product Launch: Smart Home Hub',
        message: 'Control all your smart devices from one place. Pre-order now!',
        timestamp: new Date(Date.now() - 1000 * 60 * 90),
        read: false,
      },
      {
        id: 'u8',
        type: 'info',
        title: '📱 Mobile App Released!',
        message: 'Download our new mobile app and get 10% off your first order!',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        read: false,
      },
      {
        id: 'u9',
        type: 'warning',
        title: '🔥 Hot Deal: Wireless Earbuds',
        message: 'Premium wireless earbuds now $59.99 (was $99.99). Limited time!',
        timestamp: new Date(Date.now() - 1000 * 60 * 150),
        read: false,
      },
      {
        id: 'u10',
        type: 'success',
        title: '🎮 Gaming Week Starts Now!',
        message: 'All gaming accessories up to 50% off. Don\'t miss out!',
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        read: false,
      },
      {
        id: 'u11',
        type: 'info',
        title: '💳 Payment Method Updated',
        message: 'We now accept Apple Pay and Google Pay for faster checkout!',
        timestamp: new Date(Date.now() - 1000 * 60 * 240),
        read: false,
      },
      {
        id: 'u12',
        type: 'success',
        title: '🚚 Free Shipping Week!',
        message: 'Enjoy free shipping on all orders over $50 this week!',
        timestamp: new Date(Date.now() - 1000 * 60 * 300),
        read: false,
      },
      {
        id: 'u13',
        type: 'warning',
        title: '⭐ Last Chance: 4K Monitor',
        message: 'Only 2 units left of our bestselling 27" 4K Monitor at $299!',
        timestamp: new Date(Date.now() - 1000 * 60 * 360),
        read: false,
      },
      {
        id: 'u14',
        type: 'info',
        title: '🎧 Restocked: Popular Items',
        message: 'Your favorite items are back in stock: AirPods Pro, Magic Mouse, and more!',
        timestamp: new Date(Date.now() - 1000 * 60 * 420),
        read: false,
      },
      {
        id: 'u15',
        type: 'success',
        title: '🎊 Birthday Special - 25% OFF',
        message: 'Happy Birthday! Use code BDAY25 for 25% off your next purchase!',
        timestamp: new Date(Date.now() - 1000 * 60 * 480),
        read: false,
      },
      // Read notifications
      {
        id: 'u16',
        type: 'info',
        title: '📢 Store Hours Updated',
        message: 'We\'re now open 24/7 for online shopping!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
        read: true,
      },
      {
        id: 'u17',
        type: 'success',
        title: '🎁 Loyalty Program Launched',
        message: 'Earn points with every purchase and get exclusive rewards!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 25),
        read: true,
      },
      {
        id: 'u18',
        type: 'warning',
        title: '🔔 Price Drop Alert',
        message: 'Items in your wishlist just dropped in price by 15%!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 26),
        read: true,
      },
      {
        id: 'u19',
        type: 'info',
        title: '📦 Order Delivered',
        message: 'Your order #7890 has been delivered successfully!',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 27),
        read: true,
      },
      {
        id: 'u20',
        type: 'success',
        title: '✨ Welcome Gift',
        message: 'Thanks for joining! Here\'s a 15% discount code: WELCOME15',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 28),
        read: true,
      },
    ];
  }
};

export default function Notifications() {
  const { user } = useStore();
  const isAdmin = user?.role === 'admin';
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'success' | 'error' | 'info' | 'warning'>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'unread'>('newest');

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => 
    generateInitialNotifications(isAdmin)
  );

  // Update unread count in header
  useEffect(() => {
    const unreadCount = notifications.filter((n) => !n.read).length;
    // Save to localStorage so Header can read it
    localStorage.setItem('unreadNotifications', unreadCount.toString());
    // Dispatch custom event to notify Header
    window.dispatchEvent(new Event('notificationsUpdated'));
  }, [notifications]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'info':
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getBackgroundColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'warning':
        return 'bg-yellow-50 border-yellow-200';
      case 'info':
        return 'bg-blue-50 border-blue-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  const formatTimestamp = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  // Filter and sort notifications
  const filteredNotifications = notifications
    .filter((n) => {
      // Search filter
      const matchesSearch =
        n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        n.message.toLowerCase().includes(searchTerm.toLowerCase());

      // Type filter
      const matchesType = filterType === 'all' || n.type === filterType;

      return matchesSearch && matchesType;
    })
    .sort((a, b) => {
      if (sortBy === 'newest') {
        return b.timestamp.getTime() - a.timestamp.getTime();
      } else if (sortBy === 'oldest') {
        return a.timestamp.getTime() - b.timestamp.getTime();
      } else {
        // unread first
        if (a.read === b.read) {
          return b.timestamp.getTime() - a.timestamp.getTime();
        }
        return a.read ? 1 : -1;
      }
    });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-600 mt-1">
            {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button onClick={handleMarkAllAsRead} variant="outline">
            <Check className="w-4 h-4 mr-2" />
            Mark all as read
          </Button>
        )}
      </div>

      {/* Filters */}
      <Card>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search notifications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Type Filter */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as typeof filterType)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Types</option>
              <option value="success">Success</option>
              <option value="error">Error</option>
              <option value="warning">Warning</option>
              <option value="info">Info</option>
            </select>
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="unread">Unread First</option>
          </select>
        </div>
      </Card>

      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
            <p className="text-gray-600">Try adjusting your search or filters.</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`border rounded-lg p-4 transition-all ${
                notification.read ? 'bg-white border-gray-200' : getBackgroundColor(notification.type)
              } ${!notification.read ? 'shadow-sm' : ''}`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="flex-shrink-0 mt-1">{getIcon(notification.type)}</div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-gray-900">{notification.title}</h3>
                        {!notification.read && (
                          <span className="inline-block w-2 h-2 bg-blue-500 rounded-full"></span>
                        )}
                      </div>
                      <p className="text-gray-600 mt-1 text-sm">{notification.message}</p>
                      <p className="text-xs text-gray-500 mt-2">{formatTimestamp(notification.timestamp)}</p>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {!notification.read && (
                    <button
                      onClick={() => handleMarkAsRead(notification.id)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Mark as read"
                    >
                      <Check className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(notification.id)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
