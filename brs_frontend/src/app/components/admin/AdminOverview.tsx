import { motion } from 'motion/react';
import { Armchair, Calendar, AlertCircle, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useAppContext } from '@/app/context/AppContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function AdminOverview() {
  const { seats, reservations, pricing } = useAppContext();

  const totalSeats = seats.length;
  const bookedSeats = seats.filter(s => s.status === 'booked').length;
  const todayReservations = reservations.filter(r => {
    const today = new Date().toISOString().split('T')[0];
    return r.date === today && r.status === 'Booked';
  }).length;
  const noShowCount = reservations.filter(r => r.status === 'No-Show').length;
  const noShowRate = reservations.length > 0 ? Math.round((noShowCount / reservations.length) * 100) : 0;
  const totalBluDollars = reservations.reduce((sum, r) => sum + r.cost, 0);

  const stats = [
    { label: 'Total Seats', value: totalSeats, icon: Armchair, color: 'from-blue-500 to-cyan-500', trend: '+5%', up: true },
    { label: "Today's Reservations", value: todayReservations, icon: Calendar, color: 'from-purple-500 to-pink-500', trend: '+12%', up: true },
    { label: 'No-Show Rate', value: `${noShowRate}%`, icon: AlertCircle, color: 'from-orange-500 to-red-500', trend: '-3%', up: false },
    { label: 'Blu Dollars Charged', value: `BD ${totalBluDollars}`, icon: DollarSign, color: 'from-green-500 to-emerald-500', trend: '+8%', up: true },
  ];

  // Mock chart data
  const chartData = [
    { name: 'Mon', occupancy: 65 },
    { name: 'Tue', occupancy: 72 },
    { name: 'Wed', occupancy: 58 },
    { name: 'Thu', occupancy: 81 },
    { name: 'Fri', occupancy: 90 },
    { name: 'Sat', occupancy: 45 },
    { name: 'Sun', occupancy: 38 },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Dashboard Overview</h2>
      
      {/* KPI Cards */}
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
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                <stat.icon className="size-6 text-white" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-semibold ${
                stat.up ? 'text-green-400' : 'text-red-400'
              }`}>
                {stat.up ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                {stat.trend}
              </div>
            </div>
            <p className="text-white/70 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-white">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Seat Occupancy Trend */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4">Seat Occupancy Trend</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'rgba(0,0,0,0.8)', 
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px'
                }}
              />
              <Line type="monotone" dataKey="occupancy" stroke="#8b5cf6" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* No-Show Trend */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4">System Status</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-500/20 rounded-lg border border-green-500/30">
              <span className="text-white font-medium">System Health</span>
              <span className="px-3 py-1 bg-green-500 text-white text-sm font-semibold rounded-full">
                Healthy
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <span className="text-white/70">Available Capacity</span>
              <span className="text-white font-semibold">
                {Math.round(((totalSeats - bookedSeats) / totalSeats) * 100)}%
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <span className="text-white/70">Active Bookings</span>
              <span className="text-white font-semibold">{bookedSeats}</span>
            </div>
            <div className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
              <span className="text-white/70">Total Revenue</span>
              <span className="text-white font-semibold">BD {totalBluDollars}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
        <h3 className="text-xl font-semibold text-white mb-4">Quick Stats</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-white/70 text-sm mb-1">Zones</p>
            <p className="text-2xl font-bold text-white">4</p>
          </div>
          <div className="text-center">
            <p className="text-white/70 text-sm mb-1">Time Slots</p>
            <p className="text-2xl font-bold text-white">3</p>
          </div>
          <div className="text-center">
            <p className="text-white/70 text-sm mb-1">Managers</p>
            <p className="text-2xl font-bold text-white">3</p>
          </div>
          <div className="text-center">
            <p className="text-white/70 text-sm mb-1">Active Users</p>
            <p className="text-2xl font-bold text-white">{reservations.filter((r, i, arr) => arr.findIndex(x => x.bookedBy === r.bookedBy) === i).length}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
