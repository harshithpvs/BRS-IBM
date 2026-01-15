import { motion } from 'motion/react';
import { Bell, Mail, MessageSquare, Check } from 'lucide-react';
import { Switch } from '@/app/components/ui/switch';
import { useAppContext } from '@/app/context/AppContext';

export default function NotificationsManagement() {
  const { notifications } = useAppContext();

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Bell className="size-8" />
        Notifications Management
      </h2>

      {/* Notification Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Notification Settings</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <Mail className="size-5 text-blue-400" />
              <div>
                <p className="text-white font-medium">Email Notifications</p>
                <p className="text-white/60 text-sm">Send email alerts for bookings and cancellations</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="size-5 text-purple-400" />
              <div>
                <p className="text-white font-medium">In-App Notifications</p>
                <p className="text-white/60 text-sm">Display notifications within the application</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <MessageSquare className="size-5 text-green-400" />
              <div>
                <p className="text-white font-medium">Booking Confirmations</p>
                <p className="text-white/60 text-sm">Notify users when bookings are confirmed</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <Bell className="size-5 text-orange-400" />
              <div>
                <p className="text-white font-medium">No-Show Alerts</p>
                <p className="text-white/60 text-sm">Alert managers about team no-shows</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>

          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div className="flex items-center gap-3">
              <MessageSquare className="size-5 text-yellow-400" />
              <div>
                <p className="text-white font-medium">Reminder Notifications</p>
                <p className="text-white/60 text-sm">Send reminders 30 minutes before slot</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </motion.div>

      {/* Recent Notifications */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden mb-6"
      >
        <div className="p-6 bg-white/5 border-b border-white/10">
          <h3 className="text-xl font-semibold text-white">Recent Notifications</h3>
        </div>
        
        <div className="divide-y divide-white/10 max-h-96 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="p-12 text-center">
              <Bell className="size-16 mx-auto mb-4 text-white/50" />
              <p className="text-white/70">No notifications yet</p>
            </div>
          ) : (
            notifications.map((notification, index) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-4 hover:bg-white/5 transition-colors ${
                  !notification.read ? 'bg-blue-500/10' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-white font-medium mb-1">{notification.message}</p>
                    <p className="text-white/60 text-xs">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                  </div>
                  {notification.read && (
                    <Check className="size-5 text-green-400" />
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* Notification Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="size-5 text-blue-400" />
            <p className="text-white/70 text-sm">Total Sent</p>
          </div>
          <p className="text-3xl font-bold text-white">{notifications.length}</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Check className="size-5 text-green-400" />
            <p className="text-white/70 text-sm">Read</p>
          </div>
          <p className="text-3xl font-bold text-white">
            {notifications.filter(n => n.read).length}
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-2">
            <Bell className="size-5 text-orange-400" />
            <p className="text-white/70 text-sm">Unread</p>
          </div>
          <p className="text-3xl font-bold text-white">
            {notifications.filter(n => !n.read).length}
          </p>
        </div>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ Notification Information</h3>
        <p className="text-white/70 text-sm">
          Configure system-wide notification preferences. Users can manage their individual notification 
          settings from their profile. Email notifications are sent to registered W3 email addresses.
        </p>
      </motion.div>
    </div>
  );
}
