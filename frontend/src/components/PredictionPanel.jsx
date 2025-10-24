import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, ArrowRight, AlertCircle } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:5000'

export default function PredictionPanel({ model, features }) {
  const [formData, setFormData] = useState({})
  const [prediction, setPrediction] = useState(null)
  const [loading, setLoading] = useState(false)

  const handleInputChange = (feature, value) => {
    setFormData(prev => ({
      ...prev,
      [feature]: parseFloat(value) || 0
    }))
  }

  const handlePredict = async () => {
    setLoading(true)
    try {
      const response = await axios.post(`${API_URL}/api/predict`, {
        model: model,
        features: formData,
        confidence_threshold: 0.7
      })
      setPrediction(response.data)
    } catch (error) {
      console.error('Prediction failed:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="card-glow p-6"
    >
      <div className="flex items-center space-x-3 mb-6">
        <Sparkles className="w-6 h-6 text-cyan-400" />
        <h3 className="text-xl font-bold">Make Prediction</h3>
      </div>

      <div className="space-y-4">
        {features.slice(0, 4).map((feature, index) => (
          <div key={index}>
            <label className="text-sm text-cyan-400/80 mb-1 block capitalize">
              {feature.replace('_', ' ')}
            </label>
            <input
              type="number"
              className="w-full px-4 py-2 bg-navy-900/60 border border-cyan-400/20 rounded-lg 
                         focus:border-cyan-400/60 focus:outline-none transition-all"
              placeholder={`Enter ${feature}`}
              onChange={(e) => handleInputChange(feature, e.target.value)}
            />
          </div>
        ))}

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handlePredict}
          disabled={loading}
          className="w-full btn-primary flex items-center justify-center space-x-2 mt-6"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Predict</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </motion.button>

        {prediction && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 p-4 bg-gradient-to-br from-cyan-400/10 to-blue-500/10 
                       border border-cyan-400/30 rounded-lg"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-cyan-400/80 text-sm">Prediction Result</span>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                prediction.confidence > 0.7 
                  ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                  : 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30'
              }`}>
                {(prediction.confidence * 100).toFixed(1)}% Confidence
              </span>
            </div>
            
            <div className="text-2xl font-bold mb-2">
              {prediction.prediction === 1 ? 'High Risk ⚠️' : 'Low Risk ✓'}
            </div>
            
            <div className="text-sm text-cyan-400/60 mb-3">
              {prediction.recommendation}
            </div>
            
            <div className="flex items-start space-x-2 p-3 bg-navy-900/60 rounded-lg">
              <AlertCircle className="w-5 h-5 text-cyan-400 mt-0.5" />
              <div className="text-sm text-cyan-400/80">
                {prediction.action}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
