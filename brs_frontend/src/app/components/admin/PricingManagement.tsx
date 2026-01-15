import { useState } from 'react';
import { motion } from 'motion/react';
import { DollarSign, Save, TrendingUp } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { useAppContext } from '@/app/context/AppContext';
import { toast } from 'sonner';

export default function PricingManagement() {
  const { pricing, setPricing, reservations } = useAppContext();
  const [newPrice, setNewPrice] = useState(pricing.toString());

  const handleSave = () => {
    const price = parseFloat(newPrice);
    if (isNaN(price) || price < 0) {
      toast.error('Please enter a valid price');
      return;
    }
    setPricing(price);
    toast.success('Pricing updated successfully');
  };

  const totalRevenue = reservations.reduce((sum, r) => sum + r.cost, 0);
  const averagePerBooking = reservations.length > 0 ? totalRevenue / reservations.length : 0;

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Pricing Management</h2>

      {/* Current Pricing */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-8 border border-white/30 mb-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500">
            <DollarSign className="size-8 text-white" />
          </div>
          <div>
            <p className="text-white/70 text-sm">Current Price per Reservation</p>
            <p className="text-5xl font-bold text-white">BD {pricing}</p>
          </div>
        </div>
      </motion.div>

      {/* Update Pricing */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Update Pricing</h3>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="text-white/70 text-sm mb-2 block">Blu Dollar Price per Reservation</label>
            <Input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              placeholder="Enter price"
              className="bg-white/20 text-white border-white/30 focus:border-white/60 text-lg h-12"
              min="0"
              step="1"
            />
          </div>
          <Button 
            onClick={handleSave}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white h-12 px-8"
          >
            <Save className="size-5 mr-2" />
            Save Changes
          </Button>
        </div>
        <p className="text-white/60 text-sm mt-2">
          This price will be applied to all new reservations
        </p>
      </motion.div>

      {/* Revenue Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <TrendingUp className="size-5 text-green-400" />
            <p className="text-white/70 text-sm">Total Revenue</p>
          </div>
          <p className="text-3xl font-bold text-white">BD {totalRevenue}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <p className="text-white/70 text-sm mb-2">Total Bookings</p>
          <p className="text-3xl font-bold text-white">{reservations.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <p className="text-white/70 text-sm mb-2">Avg per Booking</p>
          <p className="text-3xl font-bold text-white">BD {Math.round(averagePerBooking)}</p>
        </motion.div>
      </div>

      {/* Pricing History */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Pricing Information</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
            <span className="text-white/70">Base Price</span>
            <span className="text-white font-semibold">BD {pricing}</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
            <span className="text-white/70">Manager Billing</span>
            <span className="text-white font-semibold">Active</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
            <span className="text-white/70">Refund Policy</span>
            <span className="text-white font-semibold">Partial (50%)</span>
          </div>
        </div>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ Pricing Information</h3>
        <p className="text-white/70 text-sm">
          Blu Dollars are charged to the manager's account for each reservation. 
          The pricing applies to all zones and time slots. Partial refunds are available 
          for cancellations made at least 15 minutes before the reserved time slot.
        </p>
      </motion.div>
    </div>
  );
}
