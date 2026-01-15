import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, DollarSign, AlertCircle, LogOut, Menu, X, TrendingUp, CalendarCheck } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import FloatingParticles from '@/app/components/FloatingParticles';
import SeatBooking from '@/app/components/SeatBooking';
import NotificationPanel from '@/app/components/NotificationPanel';
import { useAppContext } from '@/app/context/AppContext';

interface ManagerDashboardProps {
  user: any;
  onLogout: () => void;
}

export default function ManagerDashboard({ user, onLogout }: ManagerDashboardProps) {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'booking' | 'team' | 'analytics'>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { reservations } = useAppContext();

  // Manager-specific data
  const teamSize = 12;
  const managerReservations = reservations.filter(r => r.managerEmail === user.email);
  const totalBluDollars = managerReservations.reduce((sum, r) => sum + r.cost, 0);
  const noShowCount = managerReservations.filter(r => r.status === 'No-Show').length;
  const activeBookings = managerReservations.filter(r => r.status === 'Booked').length;

  const stats = [
    { label: 'Team Size', value: teamSize, icon: Users, color: 'from-blue-500 to-cyan-500' },
    { label: 'Active Bookings', value: activeBookings, icon: CalendarCheck, color: 'from-purple-500 to-pink-500' },
    { label: 'Blu Dollars Spent', value: `BD ${totalBluDollars}`, icon: DollarSign, color: 'from-green-500 to-emerald-500' },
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
                <p className="text-xs text-white/70">Manager</p>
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
              Book for Team
            </button>
            <button
              onClick={() => { setCurrentPage('team'); setSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                currentPage === 'team'
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              Team Reservations
            </button>
            <button
              onClick={() => { setCurrentPage('analytics'); setSidebarOpen(false); }}
              className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                currentPage === 'analytics'
                  ? 'bg-white/20 text-white shadow-lg'
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              Analytics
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
              <h2 className="text-3xl font-bold text-white mb-6">Manager Dashboard</h2>
              
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
                        <p className="text-3xl font-bold text-white">{stat.value}</p>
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
                className="flex flex-wrap gap-4"
              >
                <Button
                  onClick={() => setCurrentPage('booking')}
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white px-8 py-6 text-lg rounded-xl shadow-xl hover:shadow-2xl transition-all"
                >
                  Book Seat for Team Member
                </Button>
                <Button
                  onClick={() => setCurrentPage('team')}
                  variant="outline"
                  className="text-white border-white/30 hover:bg-white/10 px-8 py-6 text-lg rounded-xl"
                >
                  View Team Bookings
                </Button>
              </motion.div>
            </motion.div>
          )}

          {currentPage === 'booking' && (
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Book Seat for Team Member</h2>
              <SeatBooking user={{ ...user, isManager: true }} onComplete={() => setCurrentPage('team')} />
            </div>
          )}

          {currentPage === 'team' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Team Reservations</h2>
              
              {managerReservations.length === 0 ? (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-12 border border-white/20 text-center">
                  <CalendarCheck className="size-16 mx-auto mb-4 text-white/50" />
                  <p className="text-white/70 text-lg">No team reservations yet</p>
                </div>
              ) : (
                <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-white/5">
                        <tr>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Employee</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Seat</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Zone</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Date</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Time</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Cost</th>
                          <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {managerReservations.map((reservation, index) => (
                          <motion.tr
                            key={reservation.id}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="hover:bg-white/5 transition-colors"
                          >
                            <td className="px-6 py-4 text-sm text-white">{reservation.bookedBy}</td>
                            <td className="px-6 py-4 text-sm text-white">#{reservation.seatNumber}</td>
                            <td className="px-6 py-4 text-sm text-white">{reservation.zone}</td>
                            <td className="px-6 py-4 text-sm text-white">{reservation.date}</td>
                            <td className="px-6 py-4 text-sm text-white">{reservation.timeSlot}</td>
                            <td className="px-6 py-4 text-sm text-white">BD {reservation.cost}</td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                reservation.status === 'Booked' ? 'bg-green-500 text-white' :
                                reservation.status === 'Cancelled' ? 'bg-red-500 text-white' :
                                'bg-orange-500 text-white'
                              }`}>
                                {reservation.status}
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {currentPage === 'analytics' && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-6xl mx-auto"
            >
              <h2 className="text-3xl font-bold text-white mb-6">Team Analytics</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Usage Overview */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <TrendingUp className="size-6" />
                    Usage Overview
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white/70">Booking Rate</span>
                        <span className="text-white font-semibold">
                          {managerReservations.length > 0 
                            ? `${Math.round((activeBookings / managerReservations.length) * 100)}%`
                            : '0%'
                          }
                        </span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ 
                            width: managerReservations.length > 0 
                              ? `${(activeBookings / managerReservations.length) * 100}%`
                              : '0%'
                          }}
                          className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white/70">Average Cost per Booking</span>
                        <span className="text-white font-semibold">
                          BD {managerReservations.length > 0 
                            ? Math.round(totalBluDollars / managerReservations.length)
                            : 0
                          }
                        </span>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-white/70">No-Show Rate</span>
                        <span className="text-white font-semibold">
                          {managerReservations.length > 0 
                            ? `${Math.round((noShowCount / managerReservations.length) * 100)}%`
                            : '0%'
                          }
                        </span>
                      </div>
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ 
                            width: managerReservations.length > 0 
                              ? `${(noShowCount / managerReservations.length) * 100}%`
                              : '0%'
                          }}
                          className="h-full bg-gradient-to-r from-orange-500 to-red-500"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Budget Summary */}
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                    <DollarSign className="size-6" />
                    Budget Summary
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white/70">Total Spent</span>
                      <span className="text-3xl font-bold text-white">BD {totalBluDollars}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70">Total Bookings</span>
                      <span className="text-2xl font-semibold text-white">{managerReservations.length}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70">Active Bookings</span>
                      <span className="text-2xl font-semibold text-white">{activeBookings}</span>
                    </div>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-4">Recent Bookings</h3>
                  <div className="space-y-3">
                    {managerReservations.slice(0, 5).map((reservation, index) => (
                      <motion.div
                        key={reservation.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center justify-between p-4 bg-white/5 rounded-lg"
                      >
                        <div>
                          <p className="text-white font-medium">{reservation.bookedBy}</p>
                          <p className="text-white/60 text-sm">
                            Seat #{reservation.seatNumber} • {reservation.zone} • {reservation.date}
                          </p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          reservation.status === 'Booked' ? 'bg-green-500 text-white' :
                          reservation.status === 'Cancelled' ? 'bg-red-500 text-white' :
                          'bg-orange-500 text-white'
                        }`}>
                          {reservation.status}
                        </span>
                      </motion.div>
                    ))}
                    {managerReservations.length === 0 && (
                      <p className="text-white/50 text-center py-8">No recent activity</p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
