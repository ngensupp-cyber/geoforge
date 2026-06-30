import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, Info, Sliders, BarChart3 } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

export function RightPanel() {
  const { 
    rightPanelOpen, 
    toggleRightPanel, 
    selectionArea,
    terrainResolution,
    setTerrainResolution,
    buildingDensity,
    setBuildingDensity,
    textureQuality,
    setTextureQuality,
    isExporting,
    exportProgress,
    startExport,
    exportFormat
  } = useStore()

  const exportFormats = [
    { id: 'unreal', label: 'Unreal Engine', icon: '🎮' },
    { id: 'unity', label: 'Unity', icon: '🎯' },
    { id: 'godot', label: 'Godot', icon: '🤖' },
    { id: 'blender', label: 'Blender', icon: '🔷' },
    { id: 'fbx', label: 'FBX', icon: '📦' },
    { id: 'gltf', label: 'glTF', icon: '🌐' },
  ] as const

  return (
    <AnimatePresence>
      {rightPanelOpen && (
        <motion.aside
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute right-0 top-16 bottom-20 w-80 glass-dark z-40 flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/5">
            <h2 className="text-sm font-semibold text-white">Environment Settings</h2>
            <button 
              onClick={toggleRightPanel}
              className="p-1.5 rounded-lg hover:bg-white/5 transition-colors"
            >
              <X className="w-4 h-4 text-white/50" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {/* Area Information */}
            {selectionArea && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-2 text-white/70">
                  <Info className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wider">Selected Area</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-xs text-white/40 mb-1">Area</p>
                    <p className="text-lg font-semibold text-white">{selectionArea.areaKm2.toFixed(2)} km²</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white/5 border border-white/5">
                    <p className="text-xs text-white/40 mb-1">Buildings</p>
                    <p className="text-lg font-semibold text-white">~{Math.round(selectionArea.areaKm2 * 150)}</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Terrain Resolution */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/70">
                <Sliders className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Terrain Resolution</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {(['low', 'medium', 'high', 'ultra'] as const).map((res) => (
                  <button
                    key={res}
                    onClick={() => setTerrainResolution(res)}
                    className={cn(
                      'px-3 py-2 rounded-lg text-xs font-medium transition-all magnetic-btn capitalize',
                      terrainResolution === res
                        ? 'bg-blue-500 text-white glow-primary'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80'
                    )}
                  >
                    {res}
                  </button>
                ))}
              </div>
            </div>

            {/* Building Density */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/70">
                <BarChart3 className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Building Density</span>
              </div>
              <div className="flex gap-2">
                {(['sparse', 'normal', 'dense'] as const).map((density) => (
                  <button
                    key={density}
                    onClick={() => setBuildingDensity(density)}
                    className={cn(
                      'flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all magnetic-btn capitalize',
                      buildingDensity === density
                        ? 'bg-purple-500 text-white glow-primary'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80'
                    )}
                  >
                    {density}
                  </button>
                ))}
              </div>
            </div>

            {/* Texture Quality */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-white/70">
                <Sliders className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Texture Quality</span>
              </div>
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as const).map((quality) => (
                  <button
                    key={quality}
                    onClick={() => setTextureQuality(quality)}
                    className={cn(
                      'flex-1 px-3 py-2 rounded-lg text-xs font-medium transition-all magnetic-btn capitalize',
                      textureQuality === quality
                        ? 'bg-cyan-500 text-white glow-primary'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/80'
                    )}
                  >
                    {quality}
                  </button>
                ))}
              </div>
            </div>

            {/* Export Section */}
            <div className="space-y-3 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-white/70">
                <ChevronDown className="w-4 h-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">Export Format</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {exportFormats.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => !isExporting && startExport(format.id)}
                    disabled={isExporting}
                    className={cn(
                      'p-3 rounded-xl border transition-all magnetic-btn text-left',
                      exportFormat === format.id
                        ? 'bg-blue-500/20 border-blue-500/50'
                        : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10',
                      isExporting && 'opacity-50 cursor-not-allowed'
                    )}
                  >
                    <span className="text-lg mb-1 block">{format.icon}</span>
                    <span className="text-xs font-medium text-white/90">{format.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Export Progress */}
            {isExporting && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-2 pt-4"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="text-white/60">Exporting...</span>
                  <span className="text-white/90">{exportProgress}%</span>
                </div>
                <div className="h-2 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${exportProgress}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>
              </motion.div>
            )}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
