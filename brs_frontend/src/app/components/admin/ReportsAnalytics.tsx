import { useState } from 'react';
import { motion } from 'motion/react';
import { BarChart3, Download, Calendar } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useAppContext } from '@/app/context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { toast } from 'sonner';

export default function ReportsAnalytics() {
  const { seats, reservations, zones } = useAppContext();
  const [dateRange, setDateRange] = useState('week');
  const [filterZone, setFilterZone] = useState('all');

  const handleExport = (format: 'csv' | 'pdf') => {
    toast.success(`Exporting report as ${format.toUpperCase()}...`);
  };

  // Zone utilization data
  const zoneData = zones.map(zone => {
    const zoneSeats = seats.filter(s => s.zone === zone.name);
    const bookedSeats = zoneSeats.filter(s => s.status === 'booked').length;
    return {
      name: zone.name,
      utilization: zoneSeats.length > 0 ? Math.round((bookedSeats / zoneSeats.length) * 100) : 0,
    };
  });

  // Daily reservations data
  const dailyData = [
    { day: 'Mon', reservations: 45 },
    { day: 'Tue', reservations: 52 },
    { day: 'Wed', reservations: 38 },
    { day: 'Thu', reservations: 61 },
    { day: 'Fri', reservations: 73 },
    { day: 'Sat', reservations: 28 },
    { day: 'Sun', reservations: 19 },
  ];

  // Status distribution
  const statusData = [
    { name: 'Booked', value: reservations.filter(r => r.status === 'Booked').length, color: '#22c55e' },
    { name: 'Cancelled', value: reservations.filter(r => r.status === 'Cancelled').length, color: '#ef4444' },
    { name: 'No-Show', value: reservations.filter(r => r.status === 'No-Show').length, color: '#f97316' },
  ];

  const COLORS = ['#22c55e', '#ef4444', '#f97316'];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white flex items-center gap-3">
          <BarChart3 className="size-8" />
          Reports & Analytics
        </h2>
        <div className="flex gap-2">
          <Button
            onClick={() => handleExport('csv')}
            variant="outline"
            className="text-white border-white/30 hover:bg-white/10"
          >
            <Download className="size-4 mr-2" />
            Export CSV
          </Button>
          <Button
            onClick={() => handleExport('pdf')}
            variant="outline"
            className="text-white border-white/30 hover:bg-white/10"
          >
            <Download className="size-4 mr-2" />
            Export PDF
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 mb-6">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Calendar className="size-5 text-white/70" />
            <label className="text-white font-medium">Date Range:</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:border-white/60 focus:outline-none"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>
          </div>
          
          <div className="flex items-center gap-2">
            <label className="text-white font-medium">Zone:</label>
            <select
              value={filterZone}
              onChange={(e) => setFilterZone(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:border-white/60 focus:outline-none"
            >
              <option value="all">All Zones</option>
              {zones.map(zone => (
                <option key={zone.id} value={zone.name}>{zone.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Zone Utilization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Zone Utilization</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={zoneData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="utilization" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Daily Reservations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Daily Reservations</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={dailyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="day" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="reservations" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Status Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <h3 className="text-xl font-semibold text-white mb-4">Booking Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0,0,0,0.8)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: '8px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* No-Show Analysis */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <h3 className="text-xl font-semibold text-white mb-4">No-Show Analysis</h3>
          <div className="space-y-4">
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-white/70 text-sm mb-1">Total No-Shows</p>
              <p className="text-4xl font-bold text-white">
                {reservations.filter(r => r.status === 'No-Show').length}
              </p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-white/70 text-sm mb-1">No-Show Rate</p>
              <p className="text-4xl font-bold text-white">
                {reservations.length > 0
                  ? `${Math.round((reservations.filter(r => r.status === 'No-Show').length / reservations.length) * 100)}%`
                  : '0%'}
              </p>
            </div>
            <div className="p-4 bg-white/5 rounded-lg">
              <p className="text-white/70 text-sm mb-1">Cost Impact</p>
              <p className="text-4xl font-bold text-white">
                BD {reservations.filter(r => r.status === 'No-Show').reduce((sum, r) => sum + r.cost, 0)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
      >
        <h3 className="text-xl font-semibold text-white mb-4">Summary Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Total Bookings</p>
            <p className="text-3xl font-bold text-white">{reservations.length}</p>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Active Bookings</p>
            <p className="text-3xl font-bold text-white">
              {reservations.filter(r => r.status === 'Booked').length}
            </p>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Cancellations</p>
            <p className="text-3xl font-bold text-white">
              {reservations.filter(r => r.status === 'Cancelled').length}
            </p>
          </div>
          <div className="text-center p-4 bg-white/5 rounded-lg">
            <p className="text-white/70 text-sm mb-1">Avg Occupancy</p>
            <p className="text-3xl font-bold text-white">
              {Math.round((seats.filter(s => s.status === 'booked').length / seats.length) * 100)}%
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}