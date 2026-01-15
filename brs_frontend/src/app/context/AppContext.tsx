import React, { createContext, useContext, useState, useEffect } from 'react';

interface Reservation {
  id: string;
  seatNumber: number;
  zone: string;
  date: string;
  timeSlot: string;
  status: 'Booked' | 'Cancelled' | 'No-Show';
  cost: number;
  bookedBy?: string;
  managerEmail?: string;
}

interface Seat {
  id: number;
  zone: string;
  status: 'available' | 'booked' | 'disabled';
  reservedBy?: string;
  reservedDate?: string;
  reservedTimeSlot?: string;
}

interface Zone {
  id: string;
  name: string;
  seatCount: number;
}

interface TimeSlot {
  id: string;
  time: string;
  enabled: boolean;
}

interface Manager {
  name: string;
  email: string;
  teamSize: number;
  bluDollarsUsed: number;
  noShowCount: number;
}

interface AppContextType {
  reservations: Reservation[];
  addReservation: (reservation: Omit<Reservation, 'id'>) => void;
  cancelReservation: (id: string) => void;
  seats: Seat[];
  updateSeat: (id: number, updates: Partial<Seat>) => void;
  addSeat: (seat: Omit<Seat, 'id'>) => void;
  toggleSeatStatus: (id: number) => void;
  zones: Zone[];
  addZone: (zone: Zone) => void;
  updateZone: (id: string, updates: Partial<Zone>) => void;
  timeSlots: TimeSlot[];
  addTimeSlot: (slot: TimeSlot) => void;
  updateTimeSlot: (id: string, updates: Partial<TimeSlot>) => void;
  pricing: number;
  setPricing: (price: number) => void;
  managers: Manager[];
  notifications: any[];
  addNotification: (notification: any) => void;
  markNotificationRead: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Initialize 100 seats across 4 zones
const initializeSeats = (): Seat[] => {
  const seats: Seat[] = [];
  const zonesConfig = [
    { zone: 'Zone 1', count: 25 },
    { zone: 'Zone 2', count: 25 },
    { zone: 'Zone 3', count: 25 },
    { zone: 'Zone 4', count: 25 },
  ];

  let seatId = 1;
  zonesConfig.forEach(({ zone, count }) => {
    for (let i = 0; i < count; i++) {
      seats.push({
        id: seatId++,
        zone,
        status: 'available',
      });
    }
  });

  return seats;
};

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [seats, setSeats] = useState<Seat[]>(initializeSeats());
  const [zones, setZones] = useState<Zone[]>([
    { id: 'zone1', name: 'Zone 1', seatCount: 25 },
    { id: 'zone2', name: 'Zone 2', seatCount: 25 },
    { id: 'zone3', name: 'Zone 3', seatCount: 25 },
    { id: 'zone4', name: 'Zone 4', seatCount: 25 },
  ]);
  const [timeSlots, setTimeSlots] = useState<TimeSlot[]>([
    { id: 'slot1', time: '12:00 - 13:00', enabled: true },
    { id: 'slot2', time: '13:00 - 14:00', enabled: true },
    { id: 'slot3', time: '14:00 - 15:00', enabled: true },
  ]);
  const [pricing, setPricing] = useState(50);
  const [managers, setManagers] = useState<Manager[]>([
    { name: 'John Manager', email: 'john@ibm.com', teamSize: 12, bluDollarsUsed: 450, noShowCount: 2 },
    { name: 'Sarah Team Lead', email: 'sarah@in.ibm.com', teamSize: 8, bluDollarsUsed: 300, noShowCount: 1 },
    { name: 'Mike Supervisor', email: 'mike@ibm.com', teamSize: 15, bluDollarsUsed: 600, noShowCount: 3 },
  ]);
  const [notifications, setNotifications] = useState<any[]>([
    { id: '1', message: 'New reservation made', read: false, timestamp: new Date().toISOString() },
  ]);

  const addReservation = (reservation: Omit<Reservation, 'id'>) => {
    const newReservation = {
      ...reservation,
      id: Date.now().toString(),
    };
    setReservations((prev) => [...prev, newReservation]);

    // Update seat status
    setSeats((prev) =>
      prev.map((seat) =>
        seat.id === reservation.seatNumber
          ? {
              ...seat,
              status: 'booked' as const,
              reservedBy: reservation.bookedBy,
              reservedDate: reservation.date,
              reservedTimeSlot: reservation.timeSlot,
            }
          : seat
      )
    );

    // Add notification
    addNotification({
      id: Date.now().toString(),
      message: `Seat ${reservation.seatNumber} booked for ${reservation.date}`,
      read: false,
      timestamp: new Date().toISOString(),
    });
  };

  const cancelReservation = (id: string) => {
    const reservation = reservations.find((r) => r.id === id);
    if (reservation) {
      setReservations((prev) =>
        prev.map((r) => (r.id === id ? { ...r, status: 'Cancelled' as const } : r))
      );

      // Free up the seat
      setSeats((prev) =>
        prev.map((seat) =>
          seat.id === reservation.seatNumber
            ? { ...seat, status: 'available' as const, reservedBy: undefined, reservedDate: undefined, reservedTimeSlot: undefined }
            : seat
        )
      );
    }
  };

  const updateSeat = (id: number, updates: Partial<Seat>) => {
    setSeats((prev) => prev.map((seat) => (seat.id === id ? { ...seat, ...updates } : seat)));
  };

  const addSeat = (seat: Omit<Seat, 'id'>) => {
    const newId = Math.max(...seats.map((s) => s.id), 0) + 1;
    setSeats((prev) => [...prev, { ...seat, id: newId }]);
  };

  const toggleSeatStatus = (id: number) => {
    setSeats((prev) =>
      prev.map((seat) =>
        seat.id === id
          ? { ...seat, status: seat.status === 'disabled' ? 'available' : 'disabled' }
          : seat
      )
    );
  };

  const addZone = (zone: Zone) => {
    setZones((prev) => [...prev, zone]);
  };

  const updateZone = (id: string, updates: Partial<Zone>) => {
    setZones((prev) => prev.map((zone) => (zone.id === id ? { ...zone, ...updates } : zone)));
  };

  const addTimeSlot = (slot: TimeSlot) => {
    setTimeSlots((prev) => [...prev, slot]);
  };

  const updateTimeSlot = (id: string, updates: Partial<TimeSlot>) => {
    setTimeSlots((prev) => prev.map((slot) => (slot.id === id ? { ...slot, ...updates } : slot)));
  };

  const addNotification = (notification: any) => {
    setNotifications((prev) => [notification, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <AppContext.Provider
      value={{
        reservations,
        addReservation,
        cancelReservation,
        seats,
        updateSeat,
        addSeat,
        toggleSeatStatus,
        zones,
        addZone,
        updateZone,
        timeSlots,
        addTimeSlot,
        updateTimeSlot,
        pricing,
        setPricing,
        managers,
        notifications,
        addNotification,
        markNotificationRead,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
