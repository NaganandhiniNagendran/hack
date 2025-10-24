import { motion } from 'framer-motion'
import { Lightbulb, CheckCircle, TrendingUp, Clock } from 'lucide-react'

export default function InsightsPanel({ insights }) {
  if (!insights) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.4 }}
        className="card-glow p-6"
      >
        <div className="flex items-center space-x-3 mb-4">
          <Lightbulb className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold">AI Insights</h3>
        </div>
        <div className="text-center py-8 text-cyan-400/40">
          Loading insights...
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      className="card-glow p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <Lightbulb className="w-6 h-6 text-cyan-400" />
        <h3 className="text-xl font-bold">AI Insights</h3>
      </div>

      <div className="space-y-4">
        {/* Key Metrics */}
        <div className="p-4 bg-navy-900/60 rounded-lg border border-cyan-400/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan-400/60 text-sm">Total Predictions</span>
            <TrendingUp className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-2xl font-bold">
            {insights.total_predictions?.toLocaleString()}
          </div>
        </div>

        <div className="p-4 bg-navy-900/60 rounded-lg border border-cyan-400/10">
          <div className="flex items-center justify-between mb-2">
            <span className="text-cyan-400/60 text-sm">Model Status</span>
            <CheckCircle className="w-4 h-4 text-green-400" />
          </div>
          <div className="text-xl font-bold capitalize text-green-400">
            {insights.trend}
          </div>
        </div>

        {insights.last_updated && (
          <div className="p-4 bg-navy-900/60 rounded-lg border border-cyan-400/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-cyan-400/60 text-sm">Last Updated</span>
              <Clock className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="text-sm text-cyan-400/80">
              {new Date(insights.last_updated).toLocaleString()}
            </div>
          </div>
        )}

        {/* Recommendations */}
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-cyan-400/80 mb-3">
            Recommendations
          </h4>
          <div className="space-y-2">
            {insights.recommendations?.map((rec, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start space-x-2 p-3 bg-cyan-400/5 border border-cyan-400/10 rounded-lg"
              >
                <CheckCircle className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cyan-400/80">{rec}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
