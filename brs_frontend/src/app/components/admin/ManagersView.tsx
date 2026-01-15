import { motion } from 'motion/react';
import { Users, DollarSign, AlertCircle, TrendingUp } from 'lucide-react';
import { useAppContext } from '@/app/context/AppContext';

export default function ManagersView() {
  const { managers } = useAppContext();

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6">Managers Overview</h2>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <Users className="size-6 text-blue-400" />
            <p className="text-white/70 text-sm">Total Managers</p>
          </div>
          <p className="text-4xl font-bold text-white">{managers.length}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <Users className="size-6 text-purple-400" />
            <p className="text-white/70 text-sm">Total Team Members</p>
          </div>
          <p className="text-4xl font-bold text-white">
            {managers.reduce((sum, m) => sum + m.teamSize, 0)}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
        >
          <div className="flex items-center gap-3 mb-2">
            <DollarSign className="size-6 text-green-400" />
            <p className="text-white/70 text-sm">Total Blu Dollars</p>
          </div>
          <p className="text-4xl font-bold text-white">
            BD {managers.reduce((sum, m) => sum + m.bluDollarsUsed, 0)}
          </p>
        </motion.div>
      </div>

      {/* Managers Table */}
      <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Manager</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Team Size</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Blu Dollars Used</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">No-Shows</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {managers.map((manager, index) => {
                const performanceScore = Math.max(0, 100 - (manager.noShowCount * 10));
                return (
                  <motion.tr
                    key={manager.email}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm text-white font-semibold">{manager.name}</td>
                    <td className="px-6 py-4 text-sm text-white/70">{manager.email}</td>
                    <td className="px-6 py-4 text-sm text-white">{manager.teamSize}</td>
                    <td className="px-6 py-4 text-sm text-white">BD {manager.bluDollarsUsed}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        manager.noShowCount === 0 ? 'bg-green-500 text-white' :
                        manager.noShowCount <= 2 ? 'bg-yellow-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {manager.noShowCount}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${performanceScore}%` }}
                            className={`h-full ${
                              performanceScore >= 80 ? 'bg-green-500' :
                              performanceScore >= 60 ? 'bg-yellow-500' :
                              'bg-red-500'
                            }`}
                          />
                        </div>
                        <span className="text-white/70 text-xs w-10">{performanceScore}%</span>
                      </div>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Manager Analytics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {managers.map((manager, index) => (
          <motion.div
            key={manager.email}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
          >
            <h3 className="text-xl font-semibold text-white mb-4">{manager.name}</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-white/70 text-sm">Team Size</span>
                <span className="text-white font-semibold">{manager.teamSize} members</span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-white/70 text-sm">Budget Used</span>
                <span className="text-white font-semibold">BD {manager.bluDollarsUsed}</span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-white/70 text-sm">Avg per Member</span>
                <span className="text-white font-semibold">
                  BD {Math.round(manager.bluDollarsUsed / manager.teamSize)}
                </span>
              </div>
              
              <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                <span className="text-white/70 text-sm">No-Show Rate</span>
                <span className={`font-semibold ${
                  manager.noShowCount === 0 ? 'text-green-400' :
                  manager.noShowCount <= 2 ? 'text-yellow-400' :
                  'text-red-400'
                }`}>
                  {manager.noShowCount} incidents
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-blue-500/10 border border-blue-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ Manager Information</h3>
        <p className="text-white/70 text-sm">
          This is a view-only section showing manager analytics and team performance. 
          Managers are responsible for booking seats for their team members, and all 
          Blu Dollar charges are billed to their accounts.
        </p>
      </motion.div>
    </div>
  );
}
