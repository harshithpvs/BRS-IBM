import { useState } from 'react';
import { motion } from 'motion/react';
import { FileText, Save } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Switch } from '@/app/components/ui/switch';
import { toast } from 'sonner';

export default function PoliciesManagement() {
  const [cancellationWindow, setCancellationWindow] = useState('15');
  const [refundPercentage, setRefundPercentage] = useState('50');
  const [noShowPenalty, setNoShowPenalty] = useState('25');
  const [cancellationEnabled, setCancellationEnabled] = useState(true);
  const [refundEnabled, setRefundEnabled] = useState(true);
  const [noShowPenaltyEnabled, setNoShowPenaltyEnabled] = useState(true);

  const handleSave = () => {
    toast.success('Policies updated successfully');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Policies Management</h2>

      {/* Cancellation Policy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <FileText className="size-6" />
            Cancellation Policy
          </h3>
          <Switch
            checked={cancellationEnabled}
            onCheckedChange={setCancellationEnabled}
          />
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-white/70 text-sm mb-2 block">
              Cancellation Window (minutes before slot)
            </label>
            <Input
              type="number"
              value={cancellationWindow}
              onChange={(e) => setCancellationWindow(e.target.value)}
              disabled={!cancellationEnabled}
              className="bg-white/20 text-white border-white/30 focus:border-white/60"
              min="0"
            />
            <p className="text-white/50 text-xs mt-1">
              Users can cancel up to this many minutes before their reservation
            </p>
          </div>
        </div>
      </motion.div>

      {/* Refund Policy */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <FileText className="size-6" />
            Refund Policy
          </h3>
          <Switch
            checked={refundEnabled}
            onCheckedChange={setRefundEnabled}
          />
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-white/70 text-sm mb-2 block">
              Refund Percentage
            </label>
            <Input
              type="number"
              value={refundPercentage}
              onChange={(e) => setRefundPercentage(e.target.value)}
              disabled={!refundEnabled}
              className="bg-white/20 text-white border-white/30 focus:border-white/60"
              min="0"
              max="100"
            />
            <p className="text-white/50 text-xs mt-1">
              Percentage of Blu Dollars refunded on cancellation
            </p>
          </div>
        </div>
      </motion.div>

      {/* No-Show Penalty */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <FileText className="size-6" />
            No-Show Penalty
          </h3>
          <Switch
            checked={noShowPenaltyEnabled}
            onCheckedChange={setNoShowPenaltyEnabled}
          />
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="text-white/70 text-sm mb-2 block">
              Penalty Amount (BD)
            </label>
            <Input
              type="number"
              value={noShowPenalty}
              onChange={(e) => setNoShowPenalty(e.target.value)}
              disabled={!noShowPenaltyEnabled}
              className="bg-white/20 text-white border-white/30 focus:border-white/60"
              min="0"
            />
            <p className="text-white/50 text-xs mt-1">
              Additional Blu Dollars charged for no-shows
            </p>
          </div>
        </div>
      </motion.div>

      {/* Save Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <Button
          onClick={handleSave}
          className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white h-12 text-lg"
        >
          <Save className="size-5 mr-2" />
          Save All Policies
        </Button>
      </motion.div>

      {/* Policy Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
      >
        <h3 className="text-white font-semibold mb-4">Current Policy Summary</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
            <span className="text-white/70">Cancellation Window</span>
            <span className="text-white font-semibold">
              {cancellationEnabled ? `${cancellationWindow} minutes` : 'Disabled'}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
            <span className="text-white/70">Refund Percentage</span>
            <span className="text-white font-semibold">
              {refundEnabled ? `${refundPercentage}%` : 'Disabled'}
            </span>
          </div>
          <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
            <span className="text-white/70">No-Show Penalty</span>
            <span className="text-white font-semibold">
              {noShowPenaltyEnabled ? `BD ${noShowPenalty}` : 'Disabled'}
            </span>
          </div>
        </div>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ Policy Information</h3>
        <p className="text-white/70 text-sm">
          These policies apply to all reservations across the system. Changes will take effect immediately 
          for new reservations. Existing reservations will follow the policies in effect at the time of booking.
        </p>
      </motion.div>
    </div>
  );
}
