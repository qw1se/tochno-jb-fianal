import { useState } from 'react';
import { Settings as SettingsIcon, Shield, Database, Bell, Lock, Trash2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { useNavigate } from 'react-router-dom';
import Card from '../components/UI/Card';
import Button from '../components/UI/Button';
import Input from '../components/UI/Input';
import Modal from '../components/UI/Modal';

const Settings = () => {
  const { user, addNotification } = useStore();
  const navigate = useNavigate();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [settings, setSettings] = useState({
    siteName: 'Admin Dashboard',
    emailNotifications: true,
    orderNotifications: true,
    productNotifications: false,
    autoBackup: true,
    backupFrequency: 'daily' as 'daily' | 'weekly' | 'monthly',
  });

  // Redirect if not admin
  if (user?.role !== 'admin') {
    navigate('/dashboard');
    return null;
  }

  const handleSaveSettings = () => {
    localStorage.setItem('dashboard-settings', JSON.stringify(settings));
    addNotification('success', 'Settings saved successfully');
  };

  const handleClearCache = () => {
    // Clear all non-essential localStorage items
    const essentialKeys = ['auth-storage', 'admin-dashboard-users'];
    const allKeys = Object.keys(localStorage);
    allKeys.forEach(key => {
      if (!essentialKeys.includes(key)) {
        localStorage.removeItem(key);
      }
    });
    addNotification('success', 'Cache cleared successfully');
  };

  const handleDeleteAllData = () => {
    localStorage.clear();
    addNotification('info', 'All data deleted. Please log in again.');
    setShowDeleteModal(false);
    navigate('/login');
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <SettingsIcon className="w-8 h-8 text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Settings</h1>
        </div>
        <div className="flex items-center px-4 py-2 bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 rounded-lg">
          <Shield className="w-5 h-5 mr-2" />
          <span className="font-medium">Admin Only</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* General Settings */}
        <Card>
          <div className="flex items-center space-x-3 mb-6">
            <SettingsIcon className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">General Settings</h2>
          </div>
          
          <div className="space-y-4">
            <Input
              label="Site Name"
              value={settings.siteName}
              onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Backup Frequency
              </label>
              <select
                value={settings.backupFrequency}
                onChange={(e) => setSettings({ ...settings, backupFrequency: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
              </select>
            </div>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoBackup}
                onChange={(e) => setSettings({ ...settings, autoBackup: e.target.checked })}
                className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Enable Auto Backup
              </span>
            </label>
          </div>
        </Card>

        {/* Notification Settings */}
        <Card>
          <div className="flex items-center space-x-3 mb-6">
            <Bell className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Notification Preferences</h2>
          </div>
          
          <div className="space-y-4">
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
                className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Email Notifications
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.orderNotifications}
                onChange={(e) => setSettings({ ...settings, orderNotifications: e.target.checked })}
                className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Order Notifications
              </span>
            </label>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={settings.productNotifications}
                onChange={(e) => setSettings({ ...settings, productNotifications: e.target.checked })}
                className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
              />
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Product Notifications
              </span>
            </label>
          </div>
        </Card>

        {/* Database Management */}
        <Card>
          <div className="flex items-center space-x-3 mb-6">
            <Database className="w-6 h-6 text-indigo-600" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Database Management</h2>
          </div>
          
          <div className="space-y-4">
            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
              <p className="text-sm text-blue-800 dark:text-blue-200">
                <strong>Storage Used:</strong> {(JSON.stringify(localStorage).length / 1024).toFixed(2)} KB
              </p>
              <p className="text-sm text-blue-800 dark:text-blue-200 mt-2">
                <strong>Total Items:</strong> {Object.keys(localStorage).length}
              </p>
            </div>

            <Button
              variant="outline"
              onClick={handleClearCache}
              className="w-full"
            >
              Clear Cache
            </Button>

            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg">
              <p className="text-sm text-yellow-800 dark:text-yellow-200">
                <strong>Note:</strong> Clearing cache will not delete user data or products.
              </p>
            </div>
          </div>
        </Card>

        {/* Danger Zone */}
        <Card className="border-2 border-red-200 dark:border-red-900">
          <div className="flex items-center space-x-3 mb-6">
            <Lock className="w-6 h-6 text-red-600" />
            <h2 className="text-xl font-semibold text-red-600 dark:text-red-400">Danger Zone</h2>
          </div>
          
          <div className="space-y-4">
            <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
              <p className="text-sm text-red-800 dark:text-red-200">
                <strong>Warning:</strong> The following actions cannot be undone. Please be careful.
              </p>
            </div>

            <Button
              variant="outline"
              onClick={() => setShowDeleteModal(true)}
              className="w-full border-red-300 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete All Data
            </Button>
          </div>
        </Card>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSaveSettings} className="px-8">
          Save All Settings
        </Button>
      </div>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        title="Delete All Data"
      >
        <div className="space-y-4">
          <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg">
            <p className="text-red-800 dark:text-red-200">
              <strong>⚠️ This action cannot be undone!</strong>
            </p>
            <p className="text-sm text-red-700 dark:text-red-300 mt-2">
              This will delete:
            </p>
            <ul className="list-disc list-inside text-sm text-red-700 dark:text-red-300 mt-2">
              <li>All user accounts</li>
              <li>All products</li>
              <li>All orders</li>
              <li>All settings</li>
              <li>Everything in localStorage</li>
            </ul>
          </div>

          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setShowDeleteModal(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleDeleteAllData}
              className="bg-red-600 hover:bg-red-700"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Yes, Delete Everything
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Settings;
