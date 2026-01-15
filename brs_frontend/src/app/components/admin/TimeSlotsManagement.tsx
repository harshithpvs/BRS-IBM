import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Check, X, Power } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Switch } from '@/app/components/ui/switch';
import { useAppContext } from '@/app/context/AppContext';

export default function TimeSlotsManagement() {
  const { timeSlots, addTimeSlot, updateTimeSlot } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSlotTime, setNewSlotTime] = useState('');

  const handleAddSlot = () => {
    if (newSlotTime.trim()) {
      const newId = `slot${timeSlots.length + 1}`;
      addTimeSlot({
        id: newId,
        time: newSlotTime,
        enabled: true,
      });
      setNewSlotTime('');
      setShowAddForm(false);
    }
  };

  const handleToggleSlot = (slotId: string, currentEnabled: boolean) => {
    updateTimeSlot(slotId, { enabled: !currentEnabled });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">Time Slots Management</h2>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
        >
          <Plus className="size-5 mr-2" />
          Add Time Slot
        </Button>
      </div>

      {/* Add Time Slot Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
        >
          <h3 className="text-white font-semibold mb-4">Add New Time Slot</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-white/70 text-sm mb-2 block">Time Slot</label>
              <Input
                value={newSlotTime}
                onChange={(e) => setNewSlotTime(e.target.value)}
                placeholder="e.g., 15:00 - 16:00"
                className="bg-white/20 text-white border-white/30 focus:border-white/60"
              />
            </div>
            <Button onClick={handleAddSlot} className="bg-green-500 hover:bg-green-600">
              <Check className="size-5 mr-2" />
              Add
            </Button>
            <Button onClick={() => setShowAddForm(false)} variant="outline" className="text-white border-white/30">
              Cancel
            </Button>
          </div>
        </motion.div>
      )}

      {/* Time Slots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {timeSlots.map((slot, index) => (
          <motion.div
            key={slot.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`bg-white/10 backdrop-blur-md rounded-2xl p-6 border transition-all ${
              slot.enabled 
                ? 'border-white/20 hover:border-white/40' 
                : 'border-red-500/30 hover:border-red-500/50 opacity-60'
            }`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-1">{slot.time}</h3>
                <p className="text-white/60 text-sm">
                  {slot.enabled ? 'Active' : 'Disabled'}
                </p>
              </div>
              <Switch
                checked={slot.enabled}
                onCheckedChange={() => handleToggleSlot(slot.id, slot.enabled)}
              />
            </div>
            
            <div className={`mt-4 px-4 py-2 rounded-lg text-center font-semibold ${
              slot.enabled 
                ? 'bg-green-500/20 text-green-400' 
                : 'bg-red-500/20 text-red-400'
            }`}>
              {slot.enabled ? 'Available for Booking' : 'Not Available'}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Time Slots Table */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Time Slot</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {timeSlots.map((slot) => (
                <tr key={slot.id} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 text-sm text-white font-semibold">{slot.time}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      slot.enabled 
                        ? 'bg-green-500 text-white' 
                        : 'bg-red-500 text-white'
                    }`}>
                      {slot.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <Button
                      onClick={() => handleToggleSlot(slot.id, slot.enabled)}
                      size="sm"
                      variant="outline"
                      className="text-white border-white/30 hover:bg-white/10"
                    >
                      <Power className="size-4 mr-2" />
                      {slot.enabled ? 'Disable' : 'Enable'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ Time Slot Information</h3>
        <p className="text-white/70 text-sm">
          Manage lunch time slots for seat reservations. Disabled time slots won't be available for booking.
          You can enable/disable slots as needed for maintenance or special events.
        </p>
      </motion.div>
    </div>
  );
}
