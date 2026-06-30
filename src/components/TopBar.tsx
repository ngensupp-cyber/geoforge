import { motion } from 'framer-motion'
import { Search, Bell, ChevronDown, Box } from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

export function TopBar() {
  const { currentProject, projects, setCurrentProject } = useStore()

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className="absolute top-0 left-0 right-0 h-16 glass-dark z-50 flex items-center justify-between px-6"
    >
      {/* Left section - Logo & Project */}
      <div className="flex items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center glow-primary">
            <Box className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-white tracking-tight">GeoForge</h1>
            <p className="text-xs text-muted-foreground">Premium 3D Environments</p>
          </div>
        </div>

        {/* Project Selector */}
        <div className="flex items-center gap-2">
          <div className="h-8 w-px bg-white/10" />
          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors magnetic-btn">
            <span className="text-sm text-white/90">
              {currentProject?.name || 'Select Project'}
            </span>
            <ChevronDown className="w-4 h-4 text-white/50" />
          </button>
        </div>
      </div>

      {/* Center - Search */}
      <div className="flex-1 max-w-xl mx-8">
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-focus-within:text-white/70 transition-colors" />
          <input
            type="text"
            placeholder="Search locations, coordinates, or projects..."
            className="w-full h-10 pl-12 pr-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 focus:bg-white/10 transition-all"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="px-2 py-0.5 text-xs rounded bg-white/10 text-white/50">⌘K</kbd>
          </div>
        </div>
      </div>

      {/* Right section - Notifications & Profile */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-lg hover:bg-white/5 transition-colors magnetic-btn">
          <Bell className="w-5 h-5 text-white/70" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-500 animate-pulse-slow" />
        </button>
        
        <div className="h-8 w-px bg-white/10" />
        
        <button className="flex items-center gap-3 p-1.5 pr-3 rounded-xl hover:bg-white/5 transition-colors magnetic-btn">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center">
            <span className="text-sm font-semibold text-white">JD</span>
          </div>
          <span className="text-sm text-white/90">John Doe</span>
        </button>
      </div>
    </motion.header>
  )
}
