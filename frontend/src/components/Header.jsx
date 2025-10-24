import { motion } from 'framer-motion'
import { Brain, Wifi, WifiOff } from 'lucide-react'

export default function Header({ apiStatus }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-cyan-400/20 backdrop-blur-xl bg-navy-900/40"
    >
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="relative"
            >
              <Brain className="w-12 h-12 text-cyan-400" />
              <div className="absolute inset-0 blur-xl bg-cyan-400/30 rounded-full"></div>
            </motion.div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                IntelliPredict
              </h1>
              <p className="text-cyan-400/60 text-sm">Smarter Decisions Through AI</p>
            </div>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              {apiStatus === 'connected' ? (
                <>
                  <Wifi className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400">API Connected</span>
                </>
              ) : apiStatus === 'disconnected' ? (
                <>
                  <WifiOff className="w-5 h-5 text-red-400" />
                  <span className="text-sm text-red-400">API Offline</span>
                </>
              ) : (
                <>
                  <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
                  <span className="text-sm text-cyan-400">Connecting...</span>
                </>
              )}
            </div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="px-4 py-2 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 border border-cyan-400/30 rounded-lg"
            >
              <span className="text-sm font-semibold text-cyan-400">v1.0.0</span>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
