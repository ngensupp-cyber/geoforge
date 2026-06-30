import { TopBar } from './components/TopBar'
import { LeftSidebar } from './components/LeftSidebar'
import { RightPanel } from './components/RightPanel'
import { MapViewer } from './components/MapViewer'
import { BottomPanel } from './components/BottomPanel'

function App() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-purple-500/5 pointer-events-none" />
      
      {/* Main UI Layers */}
      <TopBar />
      <LeftSidebar />
      <RightPanel />
      <MapViewer />
      <BottomPanel />
      
      {/* Ambient particles effect overlay */}
      <div className="absolute inset-0 pointer-events-none z-50">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/3 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/3 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      </div>
    </div>
  )
}

export default App
