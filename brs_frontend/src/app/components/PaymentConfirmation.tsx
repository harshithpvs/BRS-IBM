import { useState } from 'react';
import { motion } from 'motion/react';
import { Wallet, Check, X, Home } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import FloatingParticles from '@/app/components/FloatingParticles';

interface PaymentConfirmationProps {
  seat: number;
  zone: string;
  date: string;
  timeSlot: string;
  cost: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function PaymentConfirmation({
  seat,
  zone,
  date,
  timeSlot,
  cost,
  onConfirm,
  onCancel,
}: PaymentConfirmationProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSuccess(true);
    
    // Wait a bit to show success state
    setTimeout(() => {
      onConfirm();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 flex items-center justify-center p-4">
      <FloatingParticles />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
      >
        {success ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="size-20 mx-auto mb-6 rounded-full bg-green-500 flex items-center justify-center"
            >
              <Check className="size-10 text-white" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-600">Your seat has been reserved successfully.</p>
          </motion.div>
        ) : (
          <>
            {/* Icon */}
            <div className="flex justify-center mb-6">
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="p-4 rounded-full bg-gradient-to-br from-purple-500 to-blue-500"
              >
                <Wallet className="size-10 text-white" />
              </motion.div>
            </div>

            {/* Title */}
            <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
              Confirm Reservation Payment
            </h2>
            <p className="text-center text-gray-600 text-sm mb-6">
              Blu Dollars will be deducted to reserve this seat
            </p>

            {/* Booking Summary */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-3">
              <h3 className="font-semibold text-gray-800 mb-3">Booking Summary</h3>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Seat Number</span>
                <span className="font-semibold text-gray-800">#{seat}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Zone</span>
                <span className="font-semibold text-gray-800">{zone}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Date</span>
                <span className="font-semibold text-gray-800">{date}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Time Slot</span>
                <span className="font-semibold text-gray-800">{timeSlot}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 mt-3">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-800">Blu Dollar Charge</span>
                  <span className="text-xl font-bold text-purple-600">BD {cost}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">Amount billed to Manager Account</p>
              </div>
            </div>

            {/* Policy Note */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6">
              <p className="text-xs text-blue-800">
                <strong>Cancellation Policy:</strong> Cancellation allowed up to 15 minutes before slot with partial refund
              </p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <Button
                onClick={handleConfirm}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white h-12 text-base font-semibold"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="size-5 border-2 border-white/30 border-t-white rounded-full"
                    />
                    Processing...
                  </span>
                ) : (
                  `Confirm & Pay BD ${cost}`
                )}
              </Button>
              
              <Button
                onClick={onCancel}
                disabled={loading}
                variant="outline"
                className="w-full h-12"
              >
                <Home className="size-4 mr-2" />
                Back to Seat Selection
              </Button>
              
              <button
                onClick={onCancel}
                disabled={loading}
                className="w-full text-sm text-red-600 hover:text-red-700 transition-colors"
              >
                Cancel Payment
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}
