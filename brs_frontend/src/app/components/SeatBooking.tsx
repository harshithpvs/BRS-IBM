import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, Check, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useAppContext } from '@/app/context/AppContext';
import PaymentConfirmation from '@/app/components/PaymentConfirmation';

interface SeatBookingProps {
  user: any;
  onComplete?: () => void;
}

export default function SeatBooking({ user, onComplete }: SeatBookingProps) {
  const { seats, timeSlots, pricing, addReservation } = useAppContext();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [showPayment, setShowPayment] = useState(false);
  const [filterZone, setFilterZone] = useState<string>('all');

  const zones = ['Zone 1', 'Zone 2', 'Zone 3', 'Zone 4'];
  
  const filteredSeats = filterZone === 'all' 
    ? seats 
    : seats.filter(s => s.zone === filterZone);

  const handleSeatClick = (seatId: number, status: string) => {
    if (status === 'available') {
      setSelectedSeat(seatId);
    }
  };

  const handleBookNow = () => {
    if (selectedSeat && selectedTimeSlot) {
      setShowPayment(true);
    }
  };

  const handleConfirmPayment = () => {
    if (selectedSeat && selectedTimeSlot) {
      const seat = seats.find(s => s.id === selectedSeat);
      addReservation({
        seatNumber: selectedSeat,
        zone: seat?.zone || 'Zone 1',
        date: selectedDate,
        timeSlot: selectedTimeSlot,
        status: 'Booked',
        cost: pricing,
        bookedBy: user.email,
        managerEmail: user.isManager ? user.email : undefined,
      });
      setShowPayment(false);
      setSelectedSeat(null);
      setSelectedTimeSlot('');
      if (onComplete) onComplete();
    }
  };

  if (showPayment && selectedSeat) {
    const seat = seats.find(s => s.id === selectedSeat);
    return (
      <PaymentConfirmation
        seat={selectedSeat}
        zone={seat?.zone || 'Zone 1'}
        date={selectedDate}
        timeSlot={selectedTimeSlot}
        cost={pricing}
        onConfirm={handleConfirmPayment}
        onCancel={() => setShowPayment(false)}
      />
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white mb-6">Book a Seat</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Selection Panel */}
        <div className="lg:col-span-1 space-y-4">
          {/* Date Selection */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <label className="flex items-center gap-2 text-white font-medium mb-3">
              <Calendar className="size-5" />
              Select Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:border-white/60 focus:outline-none"
            />
          </div>

          {/* Time Slot Selection */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <label className="flex items-center gap-2 text-white font-medium mb-3">
              <Clock className="size-5" />
              Select Time Slot
            </label>
            <div className="space-y-2">
              {timeSlots.filter(slot => slot.enabled).map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => setSelectedTimeSlot(slot.time)}
                  className={`w-full px-4 py-3 rounded-lg text-left transition-all ${
                    selectedTimeSlot === slot.time
                      ? 'bg-white/30 text-white border-2 border-white'
                      : 'bg-white/10 text-white/70 border border-white/20 hover:bg-white/20'
                  }`}
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>

          {/* Zone Filter */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <label className="flex items-center gap-2 text-white font-medium mb-3">
              <MapPin className="size-5" />
              Filter by Zone
            </label>
            <select
              value={filterZone}
              onChange={(e) => setFilterZone(e.target.value)}
              className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:border-white/60 focus:outline-none"
            >
              <option value="all">All Zones</option>
              {zones.map(zone => (
                <option key={zone} value={zone}>{zone}</option>
              ))}
            </select>
          </div>

          {/* Booking Summary */}
          {selectedSeat && selectedTimeSlot && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 backdrop-blur-md rounded-2xl p-6 border border-white/30"
            >
              <h3 className="text-white font-semibold mb-3">Booking Summary</h3>
              <div className="space-y-2 text-sm text-white/80">
                <p>Seat: <span className="font-semibold text-white">#{selectedSeat}</span></p>
                <p>Zone: <span className="font-semibold text-white">{seats.find(s => s.id === selectedSeat)?.zone}</span></p>
                <p>Date: <span className="font-semibold text-white">{selectedDate}</span></p>
                <p>Time: <span className="font-semibold text-white">{selectedTimeSlot}</span></p>
                <p>Cost: <span className="font-semibold text-white">BD {pricing}</span></p>
              </div>
              <Button
                onClick={handleBookNow}
                className="w-full mt-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
              >
                Proceed to Payment
              </Button>
            </motion.div>
          )}
        </div>

        {/* Seat Map */}
        <div className="lg:col-span-2">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <h3 className="text-white font-semibold mb-4">Select Your Seat</h3>
            
            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="size-4 rounded bg-green-500"></div>
                <span className="text-white/70 text-sm">Available</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-4 rounded bg-red-500"></div>
                <span className="text-white/70 text-sm">Booked</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-4 rounded bg-gray-500"></div>
                <span className="text-white/70 text-sm">Disabled</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="size-4 rounded bg-blue-500 ring-2 ring-white"></div>
                <span className="text-white/70 text-sm">Selected</span>
              </div>
            </div>

            {/* Seat Grid */}
            <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-3">
              {filteredSeats.map((seat) => (
                <motion.button
                  key={seat.id}
                  onClick={() => handleSeatClick(seat.id, seat.status)}
                  disabled={seat.status !== 'available'}
                  whileHover={seat.status === 'available' ? { scale: 1.1 } : {}}
                  whileTap={seat.status === 'available' ? { scale: 0.95 } : {}}
                  className={`
                    aspect-square rounded-lg font-semibold text-xs transition-all relative
                    ${seat.status === 'available' && selectedSeat !== seat.id ? 'bg-green-500 hover:bg-green-600 text-white cursor-pointer hover:shadow-lg' : ''}
                    ${seat.status === 'booked' ? 'bg-red-500 text-white cursor-not-allowed opacity-60' : ''}
                    ${seat.status === 'disabled' ? 'bg-gray-500 text-white cursor-not-allowed opacity-40' : ''}
                    ${selectedSeat === seat.id ? 'bg-blue-500 text-white ring-2 ring-white shadow-xl' : ''}
                  `}
                >
                  {seat.id}
                  {selectedSeat === seat.id && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-white rounded-full p-0.5"
                    >
                      <Check className="size-3 text-blue-500" />
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Zone Labels */}
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {zones.map(zone => {
                const zoneSeats = seats.filter(s => s.zone === zone);
                const available = zoneSeats.filter(s => s.status === 'available').length;
                return (
                  <div key={zone} className="bg-white/5 rounded-lg p-3">
                    <p className="text-white font-medium text-sm">{zone}</p>
                    <p className="text-white/60 text-xs">{available} available</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}