import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Brain, Activity, TrendingUp, Zap, Database, BarChart3, Settings, Info } from 'lucide-react'
import axios from 'axios'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import PredictionPanel from './components/PredictionPanel'
import InsightsPanel from './components/InsightsPanel'
import BackgroundAnimation from './components/BackgroundAnimation'

const API_URL = 'http://localhost:5000'

function App() {
  const [models, setModels] = useState({})
  const [selectedModel, setSelectedModel] = useState('healthcare')
  const [insights, setInsights] = useState(null)
  const [loading, setLoading] = useState(true)
  const [apiStatus, setApiStatus] = useState('checking')

  useEffect(() => {
    checkAPIStatus()
    fetchModels()
    fetchInsights()
    
    // Refresh insights every 30 seconds
    const interval = setInterval(fetchInsights, 30000)
    return () => clearInterval(interval)
  }, [selectedModel])

  const checkAPIStatus = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/health`)
      setApiStatus('connected')
    } catch (error) {
      setApiStatus('disconnected')
      console.error('API connection failed:', error)
    }
  }

  const fetchModels = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/models`)
      setModels(response.data.models)
      setLoading(false)
    } catch (error) {
      console.error('Failed to fetch models:', error)
      setLoading(false)
    }
  }

  const fetchInsights = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/insights?model=${selectedModel}`)
      setInsights(response.data.insights)
    } catch (error) {
      console.error('Failed to fetch insights:', error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <BackgroundAnimation />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center z-10"
        >
          <Brain className="w-20 h-20 mx-auto mb-4 text-cyan-400 animate-pulse" />
          <h2 className="text-2xl font-bold text-glow">Initializing AI Models...</h2>
          <p className="text-cyan-400/60 mt-2">Loading IntelliPredict Platform</p>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <BackgroundAnimation />
      
      <div className="relative z-10">
        <Header apiStatus={apiStatus} />
        
        <main className="container mx-auto px-4 py-8">
          {/* Model Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex gap-4 flex-wrap">
              {Object.keys(models).map((modelKey) => (
                <button
                  key={modelKey}
                  onClick={() => setSelectedModel(modelKey)}
                  className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                    selectedModel === modelKey
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 shadow-lg shadow-cyan-400/50'
                      : 'bg-navy-900/60 border border-cyan-400/20 hover:border-cyan-400/40'
                  }`}
                >
                  {models[modelKey].name}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Dashboard - 2 columns */}
            <div className="lg:col-span-2">
              <Dashboard 
                model={selectedModel} 
                modelData={models[selectedModel]}
                insights={insights}
              />
            </div>

            {/* Side Panels - 1 column */}
            <div className="space-y-6">
              <PredictionPanel 
                model={selectedModel}
                features={models[selectedModel]?.features || []}
              />
              <InsightsPanel insights={insights} />
            </div>
          </div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8"
          >
            <StatCard
              icon={<Activity className="w-8 h-8" />}
              label="Predictions Made"
              value={insights?.total_predictions || 0}
              trend="+12%"
            />
            <StatCard
              icon={<TrendingUp className="w-8 h-8" />}
              label="Model Accuracy"
              value={`${((insights?.model_accuracy || 0) * 100).toFixed(1)}%`}
              trend="+5.2%"
            />
            <StatCard
              icon={<Zap className="w-8 h-8" />}
              label="Response Time"
              value="< 200ms"
              trend="-8%"
            />
            <StatCard
              icon={<Database className="w-8 h-8" />}
              label="Data Points"
              value="1.2M+"
              trend="+15%"
            />
          </motion.div>
        </main>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, trend }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="card-glow p-6"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="text-cyan-400">{icon}</div>
        <span className="text-green-400 text-sm font-semibold">{trend}</span>
      </div>
      <div className="text-3xl font-bold mb-1">{value}</div>
      <div className="text-gray-400 text-sm">{label}</div>
    </motion.div>
  )
}

export default App
