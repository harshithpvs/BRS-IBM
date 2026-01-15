import { motion } from 'motion/react';
import { Brain, AlertTriangle, TrendingUp, Sparkles } from 'lucide-react';

export default function AIIntelligence() {
  const predictions = [
    { id: 1, type: 'High Risk', seat: 23, user: 'user1@ibm.com', confidence: 85, reason: 'Pattern of 3 no-shows in last month' },
    { id: 2, type: 'Medium Risk', seat: 45, user: 'user2@ibm.com', confidence: 62, reason: 'Late cancellations detected' },
    { id: 3, type: 'Low Risk', seat: 67, user: 'user3@ibm.com', confidence: 28, reason: 'Consistent attendance record' },
  ];

  const insights = [
    { title: 'Peak Usage Time', value: '12:00 - 13:00', trend: '+15%', description: 'Highest occupancy during lunch hours' },
    { title: 'Most Popular Zone', value: 'Zone 2', trend: '+22%', description: 'Near window seating preferred' },
    { title: 'Predicted Demand', value: '85%', trend: '+8%', description: 'Expected occupancy tomorrow' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6 flex items-center gap-3">
        <Brain className="size-8" />
        AI & Intelligence
      </h2>

      {/* AI Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-purple-500/20 to-blue-500/20 backdrop-blur-md rounded-2xl p-8 border border-purple-500/30 mb-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 animate-pulse">
            <Sparkles className="size-8 text-white" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-white">AI Advisory System Active</h3>
            <p className="text-white/70">Analyzing patterns and providing intelligent insights</p>
          </div>
        </div>
      </motion.div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {insights.map((insight, index) => (
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:border-white/40 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="text-white/70 text-sm">{insight.title}</p>
              <span className="text-green-400 text-xs font-semibold flex items-center gap-1">
                <TrendingUp className="size-3" />
                {insight.trend}
              </span>
            </div>
            <p className="text-3xl font-bold text-white mb-2">{insight.value}</p>
            <p className="text-white/60 text-sm">{insight.description}</p>
          </motion.div>
        ))}
      </div>

      {/* No-Show Predictions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 overflow-hidden mb-6"
      >
        <div className="p-6 bg-white/5 border-b border-white/10">
          <h3 className="text-xl font-semibold text-white flex items-center gap-2">
            <AlertTriangle className="size-6 text-orange-400" />
            No-Show Risk Predictions
          </h3>
          <p className="text-white/60 text-sm mt-1">AI-based predictions for upcoming reservations</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Risk Level</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Seat</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">User</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Confidence</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-white">Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {predictions.map((prediction, index) => (
                <motion.tr
                  key={prediction.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-white/5 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      prediction.type === 'High Risk' ? 'bg-red-500 text-white' :
                      prediction.type === 'Medium Risk' ? 'bg-yellow-500 text-white' :
                      'bg-green-500 text-white'
                    }`}>
                      {prediction.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-white font-semibold">#{prediction.seat}</td>
                  <td className="px-6 py-4 text-sm text-white/70">{prediction.user}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden max-w-20">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${prediction.confidence}%` }}
                          className={`h-full ${
                            prediction.confidence >= 70 ? 'bg-red-500' :
                            prediction.confidence >= 40 ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                        />
                      </div>
                      <span className="text-white/70 text-xs">{prediction.confidence}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-white/70">{prediction.reason}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* AI Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 mb-6"
      >
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Sparkles className="size-6 text-yellow-400" />
          AI Recommendations
        </h3>
        <div className="space-y-3">
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <p className="text-white font-medium mb-1">🎯 Optimize Zone 3 Capacity</p>
            <p className="text-white/70 text-sm">Zone 3 shows low utilization. Consider promotional offers or layout improvements.</p>
          </div>
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <p className="text-white font-medium mb-1">✅ Peak Hour Management</p>
            <p className="text-white/70 text-sm">12:00-13:00 slot is consistently full. Consider adding an extra time slot.</p>
          </div>
          <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
            <p className="text-white font-medium mb-1">⚠️ No-Show Follow-up</p>
            <p className="text-white/70 text-sm">3 users with high no-show rates. Consider implementing automated reminders.</p>
          </div>
        </div>
      </motion.div>

      {/* Info Card */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="bg-purple-500/10 border border-purple-500/30 rounded-2xl p-6"
      >
        <h3 className="text-white font-semibold mb-2">ℹ️ AI Advisory Information</h3>
        <p className="text-white/70 text-sm">
          The AI system analyzes historical booking patterns, user behavior, and occupancy trends to provide 
          intelligent insights and predictions. These recommendations are advisory only and should be reviewed 
          by administrators before taking action. The system continuously learns and improves over time.
        </p>
      </motion.div>
    </div>
  );
}
