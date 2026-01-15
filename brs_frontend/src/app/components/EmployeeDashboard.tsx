import { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, AlertCircle, LogOut, Menu, X, CalendarCheck } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import FloatingParticles from '@/app/components/FloatingParticles';
import SeatBooking from '@/app/components/SeatBooking';
import MyReservations from '@/app/components/MyReservations';
import NotificationPanel from '@/app/components/NotificationPanel';
import { useAppContext } from '@/app/context/AppContext';

interface EmployeeDashboardProps {
  user: any;
  onLogout: () => void;
}

export default function EmployeeDashboard({ user, onLogout }: EmployeeDashboardProps) {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'booking' | 'reservations'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { reservations, seats } = useAppContext();

  const userReservations = reservations.filter(r => r.bookedBy === user.email);
  const activeReservations = userReservations.filter(r => r.status === 'Booked');
  const noShowCount = userReservations.filter(r => r.status === 'No-Show').length;
  const availableSeats = seats.filter(s => s.status === 'available').length;

  const stats = [
    { label: 'Available Seats', value: availableSeats, icon: Calendar, color: 'from-blue-500 to-cyan-500' },
    { label: 'My Bookings', value: activeReservations.length, icon: CalendarCheck, color: 'from-purple-500 to-pink-500' },
    { label: 'No-Shows', value: noShowCount, icon: AlertCircle, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <FloatingParticles />
      
      {/* Top Navigation */}
      <div className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-white/10 p-2 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
            <h1 className="text-xl font-bold text-white">Blu-Reserve</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <NotificationPanel />
            <div className="hidden md:flex items-center gap-2 text-white">
              <div className="text-right">
                <p className="text-sm font-medium">{user.email}</p>
                <p className="text-xs text-white/70">Employee</p>
              </div>
            </div>
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10"
            >
              <LogOut className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-64px)]">
        {/* Sidebar */}
        <motion.div
          initial={false}
          animate={{ x: sidebarOpen ? 0 : -280 }}
          className="fixed z-30 w-70 bg-white/10 backdrop-blur-md border-r border-white/20 h-full lg:translate-x-0"
        >
          <nav className="p-4 space-y-2">
            <button
              onClick={() => { setCurrentPage('dashboard'); setSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                currentPage === 'dashboard'
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => { setCurrentPage('booking'); setSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                currentPage === 'booking'
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              Book a Seat
            </button>
            <button
              onClick={() => { setCurrentPage('reservations'); setSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                currentPage === 'reservations'
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              My Reservations
            </button>
          </nav>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-6">
          {currentPage === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Employee Dashboard</h2>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-white/70 text-sm mb-1">{stat.label}</p>
                        <p className="text-4xl font-bold text-white">{stat.value}</p>
                      </div>
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${stat.color}`}>
                        <stat.icon className="size-8 text-white" />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <Button
                  onClick={() => setCurrentPage('booking')}
                  className="w-full md:w-auto bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all"
                >
                  Book a Seat Now
                </Button>
              </motion.div>
            </motion.div>
          )}

          {currentPage === 'booking' && <SeatBooking user={user} />}
          {currentPage === 'reservations' && <MyReservations user={user} />}
        </div>
      </div>
    </div>
  );
}
