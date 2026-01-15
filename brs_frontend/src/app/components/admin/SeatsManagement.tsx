import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Power, Check } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { useAppContext } from '@/app/context/AppContext';

export default function SeatsManagement() {
  const { seats, toggleSeatStatus, addSeat, zones } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newSeatZone, setNewSeatZone] = useState('Zone 1');
  const [filterZone, setFilterZone] = useState<string>('all');

  const handleAddSeat = () => {
    addSeat({
      zone: newSeatZone,
      status: 'available',
    });
    setShowAddForm(false);
  };

  const filteredSeats = filterZone === 'all' 
    ? seats 
    : seats.filter(s => s.zone === filterZone);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">Seats Management</h2>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
        >
          <Plus className="size-5 mr-2" />
          Add Seat
        </Button>
      </div>

      {/* Add Seat Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
        >
          <h3 className="text-white font-semibold mb-4">Add New Seat</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-white/70 text-sm mb-2 block">Zone</label>
              <select
                value={newSeatZone}
                onChange={(e) => setNewSeatZone(e.target.value)}
                className="w-full px-4 py-2 rounded-lg bg-white/20 text-white border border-white/30 focus:border-white/60 focus:outline-none"
              >
                {zones.map(zone => (
                  <option key={zone.id} value={zone.name}>{zone.name}</option>
                ))}
              </select>
            </div>
            <Button onClick={handleAddSeat} className="bg-green-500 hover:bg-green-600">
              <Check className="size-5 mr-2" />
              Add
            </Button>
            <Button onClick={() => setShowAddForm(false)} variant="outline" className="text-white border-white/30">
              Cancel
            </Button>
          </div>
        </motion.div>
      )}

      {/* Filter */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 mb-6">
        <div className="flex items-center gap-4">
          <label className="text-white font-medium">Filter by Zone:</label>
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

      {/* Seat Grid View */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6">
        <h3 className="text-white font-semibold mb-4">Seat Layout</h3>
        <div className="grid grid-cols-5 sm:grid-cols-10 md:grid-cols-15 lg:grid-cols-20 gap-2">
          {filteredSeats.map((seat) => (
            <motion.button
              key={seat.id}
              whileHover={{ scale: 1.1 }}
              onClick={() => toggleSeatStatus(seat.id)}
              className={`
                aspect-square rounded-lg text-xs font-semibold transition-all
                ${seat.status === 'available' ? 'bg-green-500 hover:bg-green-600 text-white' : ''}
                ${seat.status === 'booked' ? 'bg-red-500 text-white cursor-not-allowed' : ''}
                ${seat.status === 'disabled' ? 'bg-gray-500 hover:bg-gray-600 text-white' : ''}
              `}
              disabled={seat.status === 'booked'}
            >
              {seat.id}
            </motion.button>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 mt-4">
          <div className="flex items-center gap-2">
            <div className="size-4 rounded bg-green-500"></div>
            <span className="text-white/70 text-sm">Available ({seats.filter(s => s.status === 'available').length})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-4 rounded bg-red-500"></div>
            <span className="text-white/70 text-sm">Booked ({seats.filter(s => s.status === 'booked').length})</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="size-4 rounded bg-gray-500"></div>
            <span className="text-white/70 text-sm">Disabled ({seats.filter(s => s.status === 'disabled').length})</span>
          </div>
        </div>
      </div>

      {/* Table View */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Seat ID</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Zone</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Reserved By</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredSeats.map((seat, index) => (
                <motion.tr
                  key={seat.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.02 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-white font-semibold">#{seat.id}</td>
                  <td className="px-6 py-4 text-sm text-white">{seat.zone}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      seat.status === 'available' ? 'bg-green-500 text-white' :
                      seat.status === 'booked' ? 'bg-red-500 text-white' :
                      'bg-gray-500 text-white'
                    }`}>
                      {seat.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white">{seat.reservedBy || '-'}</td>
                  <td className="px-6 py-4">
                    <Button
                      onClick={() => toggleSeatStatus(seat.id)}
                      disabled={seat.status === 'booked'}
                      size="sm"
                      variant="outline"
                      className="text-white border-white/30 hover:bg-white/10"
                    >
                      <Power className="size-4 mr-2" />
                      {seat.status === 'disabled' ? 'Enable' : 'Disable'}
                    </Button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
