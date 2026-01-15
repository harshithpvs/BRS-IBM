import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, X, Check, AlertCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { useAppContext } from '@/app/context/AppContext';

interface MyReservationsProps {
  user: any;
}

export default function MyReservations({ user }: MyReservationsProps) {
  const { reservations, cancelReservation } = useAppContext();
  
  const userReservations = reservations.filter(r => r.bookedBy === user.email);

  const handleCancel = (id: string) => {
    if (confirm('Are you sure you want to cancel this reservation?')) {
      cancelReservation(id);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Booked':
        return 'bg-green-500';
      case 'Cancelled':
        return 'bg-red-500';
      case 'No-Show':
        return 'bg-orange-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Booked':
        return <Check className="size-4" />;
      case 'Cancelled':
        return <X className="size-4" />;
      case 'No-Show':
        return <AlertCircle className="size-4" />;
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-6">My Reservations</h2>

      {userReservations.length === 0 ? (
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 text-center">
          <Calendar className="size-16 mx-auto mb-4 text-white/50" />
          <p className="text-white/70 text-lg">No reservations yet</p>
          <p className="text-white/50 text-sm mt-2">Book a seat to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userReservations.map((reservation, index) => (
            <motion.div
              key={reservation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all"
            >
              {/* Status Badge */}
              <div className="flex items-center justify-between mb-4">
                <Badge className={`${getStatusColor(reservation.status)} text-white flex items-center gap-1`}>
                  {getStatusIcon(reservation.status)}
                  {reservation.status}
                </Badge>
                <span className="text-white/60 text-sm">BD {reservation.cost}</span>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-start gap-3">
                  <MapPin className="size-5 text-white/70 mt-0.5" />
                  <div>
                    <p className="text-white/60 text-xs">Seat & Zone</p>
                    <p className="text-white font-semibold">Seat #{reservation.seatNumber} • {reservation.zone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Calendar className="size-5 text-white/70 mt-0.5" />
                  <div>
                    <p className="text-white/60 text-xs">Date</p>
                    <p className="text-white font-semibold">{reservation.date}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="size-5 text-white/70 mt-0.5" />
                  <div>
                    <p className="text-white/60 text-xs">Time Slot</p>
                    <p className="text-white font-semibold">{reservation.timeSlot}</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              {reservation.status === 'Booked' && (
                <Button
                  onClick={() => handleCancel(reservation.id)}
                  variant="destructive"
                  size="sm"
                  className="w-full"
                >
                  <X className="size-4 mr-2" />
                  Cancel Reservation
                </Button>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
