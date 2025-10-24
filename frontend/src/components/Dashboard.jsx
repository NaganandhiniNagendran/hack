import { motion } from 'framer-motion'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { TrendingUp, Brain, BarChart3 } from 'lucide-react'

// Mock performance data
const performanceData = [
  { month: 'Jan', accuracy: 82, predictions: 1200 },
  { month: 'Feb', accuracy: 85, predictions: 1500 },
  { month: 'Mar', accuracy: 87, predictions: 1800 },
  { month: 'Apr', accuracy: 89, predictions: 2200 },
  { month: 'May', accuracy: 91, predictions: 2800 },
  { month: 'Jun', accuracy: 93, predictions: 3500 },
]

const realtimeData = [
  { time: '00:00', value: 65 },
  { time: '04:00', value: 72 },
  { time: '08:00', value: 85 },
  { time: '12:00', value: 92 },
  { time: '16:00', value: 88 },
  { time: '20:00', value: 78 },
]

export default function Dashboard({ model, modelData, insights }) {
  return (
    <div className="space-y-6">
      {/* Model Info Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-glow p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Brain className="w-8 h-8 text-cyan-400" />
            <div>
              <h2 className="text-2xl font-bold">{modelData?.name}</h2>
              <p className="text-cyan-400/60 text-sm">
                Type: {modelData?.type} | Features: {modelData?.features?.length}
              </p>
            </div>
          </div>
          <div className="px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-lg">
            <span className="text-green-400 font-semibold">Active</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="p-4 bg-navy-900/60 rounded-lg border border-cyan-400/10">
            <div className="text-cyan-400/60 text-sm mb-1">Current Accuracy</div>
            <div className="text-2xl font-bold">
              {((modelData?.performance?.accuracy || 0) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="p-4 bg-navy-900/60 rounded-lg border border-cyan-400/10">
            <div className="text-cyan-400/60 text-sm mb-1">Samples Trained</div>
            <div className="text-2xl font-bold">
              {(modelData?.performance?.samples_trained || 0).toLocaleString()}
            </div>
          </div>
          <div className="p-4 bg-navy-900/60 rounded-lg border border-cyan-400/10">
            <div className="text-cyan-400/60 text-sm mb-1">Status</div>
            <div className="text-2xl font-bold text-green-400">
              {insights?.trend || 'Stable'}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Performance Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="card-glow p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <TrendingUp className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold">Model Performance Trend</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={performanceData}>
            <defs>
              <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00D9FF" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00D9FF" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#00D9FF20" />
            <XAxis dataKey="month" stroke="#00D9FF80" />
            <YAxis stroke="#00D9FF80" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0A1628',
                border: '1px solid #00D9FF40',
                borderRadius: '8px'
              }}
            />
            <Area
              type="monotone"
              dataKey="accuracy"
              stroke="#00D9FF"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorAccuracy)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Real-time Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card-glow p-6"
      >
        <div className="flex items-center space-x-3 mb-6">
          <BarChart3 className="w-6 h-6 text-cyan-400" />
          <h3 className="text-xl font-bold">Real-time Prediction Activity</h3>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={realtimeData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#00D9FF20" />
            <XAxis dataKey="time" stroke="#00D9FF80" />
            <YAxis stroke="#00D9FF80" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#0A1628',
                border: '1px solid #00D9FF40',
                borderRadius: '8px'
              }}
            />
            <Line
              type="monotone"
              dataKey="value"
              stroke="#00FFF0"
              strokeWidth={3}
              dot={{ fill: '#00FFF0', r: 5 }}
              activeDot={{ r: 8 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}
