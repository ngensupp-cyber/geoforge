import { motion, AnimatePresence } from 'framer-motion'
import { 
  FolderOpen, 
  Map as MapIcon, 
  Mountain, 
  Building2, 
  Palette, 
  Box, 
  Download, 
  Settings,
  ChevronRight,
  Layers,
  Trees,
  Waves
} from 'lucide-react'
import { useStore } from '../store/useStore'
import { cn } from '../lib/utils'

const menuItems = [
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'maps', label: 'Maps', icon: MapIcon },
  { id: 'terrain', label: 'Terrain', icon: Mountain },
  { id: 'buildings', label: 'Buildings', icon: Building2 },
  { id: 'roads', label: 'Roads', icon: Layers },
  { id: 'water', label: 'Water', icon: Waves },
  { id: 'forests', label: 'Forests', icon: Trees },
  { id: 'materials', label: 'Materials', icon: Palette },
  { id: 'assets', label: 'Assets', icon: Box },
]

const bottomItems = [
  { id: 'export', label: 'Export', icon: Download },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function LeftSidebar() {
  const { leftPanelOpen, toggleLeftPanel, projects, currentProject, setCurrentProject } = useStore()

  return (
    <AnimatePresence>
      {leftPanelOpen && (
        <motion.aside
          initial={{ x: -300, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -300, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="absolute left-0 top-16 bottom-0 w-64 glass-dark z-40 flex flex-col"
        >
          {/* Projects List */}
          <div className="p-4 border-b border-white/5">
            <h2 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">
              Recent Projects
            </h2>
            <div className="space-y-1">
              {projects.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setCurrentProject(project)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all magnetic-btn',
                    currentProject?.id === project.id 
                      ? 'bg-blue-500/20 border border-blue-500/30' 
                      : 'hover:bg-white/5 border border-transparent'
                  )}
                >
                  <div className={cn(
                    'w-8 h-8 rounded-lg flex items-center justify-center',
                    currentProject?.id === project.id 
                      ? 'bg-blue-500/30' 
                      : 'bg-white/5'
                  )}>
                    <MapIcon className="w-4 h-4 text-white/70" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="text-sm text-white/90 truncate">{project.name}</p>
                    <p className="text-xs text-white/40">{project.location}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Navigation */}
          <nav className="flex-1 p-4 overflow-y-auto">
            <h2 className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-3">
              Generation Tools
            </h2>
            <div className="space-y-1">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all magnetic-btn group"
                >
                  <item.icon className="w-4 h-4 text-white/60 group-hover:text-white/90 transition-colors" />
                  <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                  <ChevronRight className="w-3 h-3 text-white/30 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              ))}
            </div>
          </nav>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-white/5">
            <div className="space-y-1">
              {bottomItems.map((item) => (
                <button
                  key={item.id}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-white/5 transition-all magnetic-btn group"
                >
                  <item.icon className="w-4 h-4 text-white/60 group-hover:text-white/90 transition-colors" />
                  <span className="text-sm text-white/80 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
