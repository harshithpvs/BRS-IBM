import { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, Edit, Check, X } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { useAppContext } from '@/app/context/AppContext';

export default function ZonesManagement() {
  const { zones, seats, addZone, updateZone } = useAppContext();
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingZone, setEditingZone] = useState<string | null>(null);
  const [newZoneName, setNewZoneName] = useState('');
  const [editZoneName, setEditZoneName] = useState('');

  const handleAddZone = () => {
    if (newZoneName.trim()) {
      const newId = `zone${zones.length + 1}`;
      addZone({
        id: newId,
        name: newZoneName,
        seatCount: 0,
      });
      setNewZoneName('');
      setShowAddForm(false);
    }
  };

  const handleEditZone = (zoneId: string) => {
    if (editZoneName.trim()) {
      updateZone(zoneId, { name: editZoneName });
      setEditingZone(null);
      setEditZoneName('');
    }
  };

  const startEdit = (zone: any) => {
    setEditingZone(zone.id);
    setEditZoneName(zone.name);
  };

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-3xl font-bold text-white">Zones Management</h2>
        <Button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
        >
          <Plus className="size-5 mr-2" />
          Add Zone
        </Button>
      </div>

      {/* Add Zone Form */}
      {showAddForm && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
        >
          <h3 className="text-white font-semibold mb-4">Add New Zone</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="text-white/70 text-sm mb-2 block">Zone Name</label>
              <Input
                value={newZoneName}
                onChange={(e) => setNewZoneName(e.target.value)}
                placeholder="e.g., Zone 5"
                className="bg-white/20 text-white border-white/30 focus:border-white/60"
              />
            </div>
            <Button onClick={handleAddZone} className="bg-green-500 hover:bg-green-600">
              <Check className="size-5 mr-2" />
              Add
            </Button>
            <Button onClick={() => setShowAddForm(false)} variant="outline" className="text-white border-white/30">
              Cancel
            </Button>
          </div>
        </motion.div>
      )}

      {/* Zones Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {zones.map((zone, index) => {
          const zoneSeats = seats.filter(s => s.zone === zone.name);
          const availableSeats = zoneSeats.filter(s => s.status === 'available').length;
          
          return (
            <motion.div
              key={zone.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all"
            >
              {editingZone === zone.id ? (
                <div className="space-y-4">
                  <Input
                    value={editZoneName}
                    onChange={(e) => setEditZoneName(e.target.value)}
                    className="bg-white/20 text-white border-white/30"
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleEditZone(zone.id)}
                      size="sm"
                      className="bg-green-500 hover:bg-green-600"
                    >
                      <Check className="size-4" />
                    </Button>
                    <Button
                      onClick={() => {
                        setEditingZone(null);
                        setEditZoneName('');
                      }}
                      size="sm"
                      variant="outline"
                      className="text-white border-white/30"
                    >
                      <X className="size-4" />
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{zone.name}</h3>
                      <p className="text-white/60 text-sm">{zoneSeats.length} seats total</p>
                    </div>
                    <Button
                      onClick={() => startEdit(zone)}
                      size="sm"
                      variant="outline"
                      className="text-white border-white/30 hover:bg-white/10"
                    >
                      <Edit className="size-4" />
                    </Button>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-white/70">Available</span>
                      <span className="text-green-400 font-semibold">{availableSeats}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70">Booked</span>
                      <span className="text-red-400 font-semibold">
                        {zoneSeats.filter(s => s.status === 'booked').length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/70">Disabled</span>
                      <span className="text-gray-400 font-semibold">
                        {zoneSeats.filter(s => s.status === 'disabled').length}
                      </span>
                    </div>
                    
                    {/* Progress Bar */}
                    <div className="mt-4">
                      <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ 
                            width: zoneSeats.length > 0 
                              ? `${(availableSeats / zoneSeats.length) * 100}%`
                              : '0%'
                          }}
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
                        />
                      </div>
                      <p className="text-white/60 text-xs mt-1">
                        {zoneSeats.length > 0 
                          ? `${Math.round((availableSeats / zoneSeats.length) * 100)}%`
                          : '0%'
                        } available
                      </p>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Zone Details Table */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Zone Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Total Seats</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Available</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Booked</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Disabled</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Occupancy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {zones.map((zone) => {
                const zoneSeats = seats.filter(s => s.zone === zone.name);
                const available = zoneSeats.filter(s => s.status === 'available').length;
                const booked = zoneSeats.filter(s => s.status === 'booked').length;
                const disabled = zoneSeats.filter(s => s.status === 'disabled').length;
                const occupancy = zoneSeats.length > 0 
                  ? Math.round((booked / zoneSeats.length) * 100)
                  : 0;
                
                return (
                  <tr key={zone.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-sm text-white font-semibold">{zone.name}</td>
                    <td className="px-6 py-4 text-sm text-white">{zoneSeats.length}</td>
                    <td className="px-6 py-4 text-sm text-green-400 font-semibold">{available}</td>
                    <td className="px-6 py-4 text-sm text-red-400 font-semibold">{booked}</td>
                    <td className="px-6 py-4 text-sm text-gray-400 font-semibold">{disabled}</td>
                    <td className="px-6 py-4 text-sm text-white font-semibold">{occupancy}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
