import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import maplibregl from 'maplibre-gl'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useStore } from '../store/useStore'
import { Square, Pentagon, Hand } from 'lucide-react'
import { cn } from '../lib/utils'

export function MapViewer() {
  const mapContainerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<maplibregl.Map | null>(null)
  const { 
    selectedTool, 
    setSelectionTool, 
    isSelecting, 
    setIsSelecting,
    setSelectionArea,
    toggleLeftPanel,
    toggleRightPanel
  } = useStore()

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return

    mapRef.current = new maplibregl.Map({
      container: mapContainerRef.current,
      style: 'https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json',
      center: [-122.4194, 37.7749],
      zoom: 12,
      pitch: 45,
      bearing: -17.6,
      antialias: true,
      attributionControl: false,
    })

    const map = mapRef.current

    map.addControl(new maplibregl.NavigationControl({ showCompass: true }), 'top-right')
    map.addControl(new maplibregl.ScaleControl({ position: 'bottom-left' }), 'bottom-left')

    map.on('load', () => {
      map.addSource('selection', {
        type: 'geojson',
        data: {
          type: 'Feature',
          geometry: null,
          properties: {}
        }
      })

      map.addLayer({
        id: 'selection-fill',
        type: 'fill',
        source: 'selection',
        paint: {
          'fill-color': '#3b82f6',
          'fill-opacity': 0.3
        }
      })

      map.addLayer({
        id: 'selection-line',
        type: 'line',
        source: 'selection',
        paint: {
          'line-color': '#60a5fa',
          'line-width': 2,
          'line-dasharray': [2, 2]
        }
      })
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  const tools = [
    { id: 'rectangle', icon: Square, label: 'Rectangle Select' },
    { id: 'polygon', icon: Pentagon, label: 'Polygon Select' },
    { id: 'pan', icon: Hand, label: 'Pan' },
  ] as const

  return (
    <div className="absolute inset-0 z-0">
      {/* Map Container */}
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Tool Bar */}
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="absolute top-20 left-1/2 -translate-x-1/2 glass-dark rounded-2xl p-2 flex items-center gap-1 z-30"
      >
        {tools.map((tool) => (
          <button
            key={tool.id}
            onClick={() => setSelectionTool(selectedTool === tool.id ? null : tool.id)}
            className={cn(
              'p-3 rounded-xl transition-all magnetic-btn group relative',
              selectedTool === tool.id
                ? 'bg-blue-500 text-white glow-primary'
                : 'text-white/60 hover:bg-white/5 hover:text-white/90'
            )}
            title={tool.label}
          >
            <tool.icon className="w-5 h-5" />
            {selectedTool === tool.id && (
              <motion.div
                layoutId="activeTool"
                className="absolute inset-0 rounded-xl bg-blue-500 -z-10"
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            )}
          </button>
        ))}
      </motion.div>

      {/* Panel Toggles */}
      <div className="absolute top-20 left-6 z-30 space-y-2">
        <button
          onClick={toggleLeftPanel}
          className="p-2.5 rounded-xl glass-dark text-white/70 hover:text-white transition-colors magnetic-btn"
        >
          <Hand className="w-4 h-4 rotate-90" />
        </button>
      </div>

      <div className="absolute top-20 right-6 z-30 space-y-2">
        <button
          onClick={toggleRightPanel}
          className="p-2.5 rounded-xl glass-dark text-white/70 hover:text-white transition-colors magnetic-btn"
        >
          <Hand className="w-4 h-4 -rotate-90" />
        </button>
      </div>

      {/* Coordinates Display */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-24 left-6 glass-dark rounded-xl px-4 py-2 z-30"
      >
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className="text-white/40">LAT</span>
            <span className="text-white/90">37.7749°</span>
          </div>
          <div className="h-3 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="text-white/40">LNG</span>
            <span className="text-white/90">-122.4194°</span>
          </div>
          <div className="h-3 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="text-white/40">ZOOM</span>
            <span className="text-white/90">12</span>
          </div>
        </div>
      </motion.div>

      {/* Selection Status */}
      {isSelecting && (
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="absolute top-28 left-1/2 -translate-x-1/2 px-4 py-2 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-sm z-30"
        >
          Click and drag to select area...
        </motion.div>
      )}
    </div>
  )
}
