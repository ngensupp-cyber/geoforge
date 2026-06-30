import { motion, AnimatePresence } from 'framer-motion'
import { X, Terminal, Activity, FileCode, ChevronUp, ChevronDown } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

const logs = [
  { id: 1, type: 'info', message: 'Map loaded successfully', time: '10:23:45' },
  { id: 2, type: 'success', message: 'Terrain data fetched', time: '10:23:46' },
  { id: 3, type: 'info', message: 'Building footprints loaded', time: '10:23:47' },
  { id: 4, type: 'warning', message: 'Texture cache miss for sector 7G', time: '10:23:48' },
  { id: 5, type: 'info', message: 'Road network generated', time: '10:23:49' },
]

export function BottomPanel() {
  const { 
    bottomPanelOpen, 
    toggleBottomPanel,
    isExporting,
    exportProgress,
    exportFormat
  } = useStore()

  return (
    <AnimatePresence>
      {bottomPanelOpen && (
        <motion.div
          initial={{ y: 300 }}
          animate={{ y: 0 }}
          exit={{ y: 300 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute bottom-0 left-0 right-0 h-20 glass-dark z-40 flex items-center justify-between px-6"
        >
          {/* Left - Stats */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-green-400" />
                <span className="text-xs text-white/50">Status:</span>
                <span className="text-sm text-white/90 font-medium">Active</span>
              </div>
              <div className="h-4 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-white/50">Vertices:</span>
                <span className="text-sm text-white/90 font-mono">2,847,392</span>
              </div>
              <div className="h-4 w-px bg-white/10" />
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-white/50">FPS:</span>
                <span className="text-sm text-white/90 font-mono">60</span>
              </div>
            </div>
          </div>

          {/* Center - Export Progress */}
          {isExporting && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex-1 max-w-md mx-8"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs text-white/60 whitespace-nowrap">
                  Exporting to {exportFormat?.toUpperCase()}...
                </span>
                <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${exportProgress}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500"
                  />
                </div>
                <span className="text-xs text-white/90 font-mono w-12 text-right">
                  {exportProgress}%
                </span>
              </div>
            </motion.div>
          )}

          {/* Right - Logs Toggle */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-xs text-white/40 font-mono">
              <span>{logs.length} events</span>
            </div>
            <button
              onClick={toggleBottomPanel}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              <ChevronDown className="w-4 h-4 text-white/50" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
