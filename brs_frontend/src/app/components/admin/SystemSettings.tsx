import { useState } from 'react';
import { motion } from 'motion/react';
import { Settings, Save, Database, Shield, Clock } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Switch } from '@/app/components/ui/switch';
import { toast } from 'sonner';

export default function SystemSettings() {
  const [bookingWindow, setBookingWindow] = useState('7');
  const [maxReservations, setMaxReservations] = useState('5');
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const handleSave = () => {
    toast.success('System settings updated successfully');
  };

  const auditLogs = [
    { id: 1, action: 'Seat 23 disabled', user: 'admin@ibm.com', timestamp: '2026-01-15 10:30:00' },
    { id: 2, action: 'Pricing updated to BD 50', user: 'admin@ibm.com', timestamp: '2026-01-15 09:15:00' },
    { id: 3, action: 'Zone 4 created', user: 'admin@ibm.com', timestamp: '2026-01-14 16:45:00' },
    { id: 4, action: 'Time slot added', user: 'admin@ibm.com', timestamp: '2026-01-14 14:20:00' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Settings className="size-8" />
        System Settings
      </h2>

      {/* Booking Configuration */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Clock className="size-6" />
          Booking Configuration
        </h3>
        <div className="space-y-4">
          <div>
            <label className="text-white/70 text-sm mb-2 block">
              Booking Window (days in advance)
            </label>
            <Input
              type="number"
              value={bookingWindow}
              onChange={(e) => setBookingWindow(e.target.value)}
              className="bg-white/20 text-white border-white/30 focus:border-white/60"
              min="1"
            />
            <p className="text-white/50 text-xs mt-1">
              Users can book seats up to this many days in advance
            </p>
          </div>

          <div>
            <label className="text-white/70 text-sm mb-2 block">
              Maximum Reservations per User
            </label>
            <Input
              type="number"
              value={maxReservations}
              onChange={(e) => setMaxReservations(e.target.value)}
              className="bg-white/20 text-white border-white/30 focus:border-white/60"
              min="1"
            />
            <p className="text-white/50 text-xs mt-1">
              Maximum number of active reservations allowed per user
            </p>
          </div>
        </div>
      </motion.div>

      {/* System Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Shield className="size-6" />
          System Status
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
            <div>
              <p className="text-white font-medium">Maintenance Mode</p>
              <p className="text-white/60 text-sm">Temporarily disable all bookings</p>
            </div>
            <Switch
              checked={maintenanceMode}
              onCheckedChange={setMaintenanceMode}
            />
          </div>

          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="size-3 rounded-full bg-green-500 animate-pulse" />
              <div>
                <p className="text-white font-medium">System Status: Operational</p>
                <p className="text-white/60 text-sm">All services running normally</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* System Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Database className="size-6" />
          System Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Version</p>
            <p className="text-white font-semibold">v1.0.0</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Last Updated</p>
            <p className="text-white font-semibold">Jan 15, 2026</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Database Status</p>
            <p className="text-green-400 font-semibold">Connected</p>
          </div>
          <div className="p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Uptime</p>
            <p className="text-white font-semibold">99.9%</p>
          </div>
        </div>
      </motion.div>

      {/* Audit Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden mb-6"
      >
        <div className="p-6 bg-white/5 border-b border-white/10">
          <h3 className="text-xl font-semibold text-white">Audit Log (Read-Only)</h3>
          <p className="text-white/60 text-sm mt-1">Recent system changes and administrative actions</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Action</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {auditLogs.map((log, index) => (
                <motion.tr
                  key={log.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white">{log.action}</td>
                  <td className="px-6 py-4 text-sm text-white/70">{log.user}</td>
                  <td className="px-6 py-4 text-sm text-white/70">{log.timestamp}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        <Button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white h-12 text-lg"
        >
          <Save className="size-5 mr-2" />
          Save System Settings
        </Button>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ System Settings Information</h3>
        <p className="text-white/70 text-sm">
          These settings affect the entire system. Changes to booking windows and reservation limits 
          will apply to all users. The audit log is read-only and tracks all administrative actions 
          for security and compliance purposes.
        </p>
      </motion.div>
    </div>
  );
}
