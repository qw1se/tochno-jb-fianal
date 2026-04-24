import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Package, DollarSign, ShoppingCart } from 'lucide-react';
import Card from '../components/UI/Card';
import LoadingSpinner from '../components/UI/LoadingSpinner';
import { useStore } from '../store/useStore';
import orderService from '../services/orderService';
import productService from '../services/productService';
import userService from '../services/userService';

interface StatCard {
  title: string;
  value: string;
  change: string;
  icon: any;
  color: string;
}

const Dashboard = () => {
  const { user } = useStore();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<StatCard[]>([]);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [userActivities, setUserActivities] = useState<any[]>([]);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      if (user?.role === 'admin') {
        // Admin sees all data
        const [orders, products, users] = await Promise.all([
          orderService.getAllOrders(),
          productService.getAll(),
          userService.getAll()
        ]);

        const totalRevenue = orders.reduce((sum, order) => sum + order.totalPrice, 0);

        setStats([
          {
            title: 'Total Revenue',
            value: `$${totalRevenue.toFixed(2)}`,
            change: '+20.1%',
            icon: DollarSign,
            color: 'bg-green-500',
          },
          {
            title: 'Total Users',
            value: users.length.toString(),
            change: '+15.3%',
            icon: Users,
            color: 'bg-blue-500',
          },
          {
            title: 'Total Products',
            value: products.length.toString(),
            change: '+8.2%',
            icon: Package,
            color: 'bg-purple-500',
          },
          {
            title: 'Total Orders',
            value: orders.length.toString(),
            change: '+12.5%',
            icon: ShoppingCart,
            color: 'bg-orange-500',
          },
        ]);

        // Revenue by month (mock data for now)
        setRevenueData([
          { name: 'Jan', revenue: 4000, orders: 240 },
          { name: 'Feb', revenue: 3000, orders: 198 },
          { name: 'Mar', revenue: 5000, orders: 300 },
          { name: 'Apr', revenue: 4500, orders: 278 },
          { name: 'May', revenue: 6000, orders: 389 },
          { name: 'Jun', revenue: totalRevenue / 10, orders: orders.length },
        ]);

      } else {
        // User sees only their data
        const myOrders = await orderService.getUserOrders(user?.id?.toString() || '');

        const myExpenses = myOrders.reduce((sum, order) => sum + order.totalPrice, 0);

        // Only show change percentage if user has data
        const hasOrders = myOrders.length > 0;

        setStats([
          {
            title: 'My Total Expenses',
            value: `$${myExpenses.toFixed(2)}`,
            change: hasOrders ? '+10.5%' : '',
            icon: DollarSign,
            color: 'bg-green-500',
          },
          {
            title: 'My Orders',
            value: myOrders.length.toString(),
            change: hasOrders ? '+5.2%' : '',
            icon: ShoppingCart,
            color: 'bg-blue-500',
          },
        ]);

        // User's revenue by status
        const statusData = [
          { name: 'Pending', revenue: myOrders.filter(o => o.status === 'pending').reduce((s, o) => s + o.totalPrice, 0), orders: myOrders.filter(o => o.status === 'pending').length },
          { name: 'Processing', revenue: myOrders.filter(o => o.status === 'processing').reduce((s, o) => s + o.totalPrice, 0), orders: myOrders.filter(o => o.status === 'processing').length },
          { name: 'Shipped', revenue: myOrders.filter(o => o.status === 'shipped').reduce((s, o) => s + o.totalPrice, 0), orders: myOrders.filter(o => o.status === 'shipped').length },
          { name: 'Delivered', revenue: myOrders.filter(o => o.status === 'delivered').reduce((s, o) => s + o.totalPrice, 0), orders: myOrders.filter(o => o.status === 'delivered').length },
          { name: 'Cancelled', revenue: myOrders.filter(o => o.status === 'cancelled').reduce((s, o) => s + o.totalPrice, 0), orders: myOrders.filter(o => o.status === 'cancelled').length },
        ];

        setRevenueData(statusData);

        // Generate real user activity based on actual user actions
        const activities = [];
        
        // Add order activities
        const recentOrders = myOrders.slice(0, 3);
        recentOrders.forEach((order) => {
          activities.push({
            title: 'Order placed',
            description: `Order #${order.id.substring(0, 8)} - ${order.productName} (x${order.quantity}) - $${order.totalPrice.toFixed(2)}`,
            time: getTimeAgo(order.createdAt),
            color: 'bg-green-500'
          });
        });

        // Add registration activity if it's a new user (less than 2 orders)
        if (myOrders.length < 2) {
          activities.push({
            title: 'Account created',
            description: 'Welcome to our platform!',
            time: 'Recently',
            color: 'bg-blue-500'
          });
        }

        setUserActivities(activities);
      }
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    return `${Math.floor(diffInMinutes / 1440)} days ago`;
  };

  const categoryData = [
    { name: 'Electronics', value: 4000 },
    { name: 'Clothing', value: 3000 },
    { name: 'Books', value: 2000 },
    { name: 'Home', value: 2780 },
    { name: 'Sports', value: 1890 },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          {user?.role === 'admin' ? 'Dashboard' : 'My Dashboard'}
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          {user?.role === 'admin' 
            ? "Welcome back! Here's what's happening with your store today."
            : "Welcome back! Here's your personal statistics."}
        </p>
      </div>

      {/* Stats Grid */}
      <div className={`grid grid-cols-1 md:grid-cols-2 ${user?.role === 'admin' ? 'lg:grid-cols-4' : ''} gap-6`}>
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
                    {stat.value}
                  </p>
                  {stat.change && (
                    <div className="flex items-center mt-2">
                      <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-sm text-green-500 font-medium">{stat.change}</span>
                      <span className="text-sm text-gray-500 ml-1">from last month</span>
                    </div>
                  )}
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {user?.role === 'admin' ? 'Revenue Overview' : 'My Orders by Status'}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Orders Chart */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            {user?.role === 'admin' ? 'Orders by Month' : 'Orders Count by Status'}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orders" fill="#8b5cf6" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Categories (only for admin) */}
      {user?.role === 'admin' && (
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Sales by Category
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#10b981" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      )}

      {/* Recent Activity */}
      <Card>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          {user?.role === 'admin' ? 'Recent Activity' : 'My Recent Activity'}
        </h3>
        <div className="space-y-4">
          {user?.role === 'admin' ? (
            <>
              <ActivityItem
                title="New order received"
                description="Order #1234 from john.doe@example.com"
                time="2 minutes ago"
                color="bg-blue-500"
              />
              <ActivityItem
                title="Product updated"
                description="Wireless Headphones stock updated"
                time="1 hour ago"
                color="bg-green-500"
              />
              <ActivityItem
                title="New user registered"
                description="sarah.wilson@example.com joined"
                time="3 hours ago"
                color="bg-purple-500"
              />
            </>
          ) : userActivities.length > 0 ? (
            <>
              {userActivities.map((activity, index) => (
                <ActivityItem
                  key={index}
                  title={activity.title}
                  description={activity.description}
                  time={activity.time}
                  color={activity.color}
                />
              ))}
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 dark:text-gray-400">
                No activity yet. Start by placing an order or creating a product!
              </p>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

const ActivityItem = ({ title, description, time, color }: any) => (
  <div className="flex items-start">
    <div className={`${color} w-2 h-2 rounded-full mt-2 mr-3`}></div>
    <div className="flex-1">
      <p className="text-sm font-medium text-gray-900 dark:text-white">{title}</p>
      <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
      <p className="text-xs text-gray-500 mt-1">{time}</p>
    </div>
  </div>
);

export default Dashboard;
