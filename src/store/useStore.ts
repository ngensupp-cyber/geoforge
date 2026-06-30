import { create } from 'zustand'

export interface Project {
  id: string
  name: string
  location: string
  createdAt: Date
  area: number
  buildings: number
}

export interface SelectionArea {
  coordinates: [number, number][]
  center: [number, number]
  areaKm2: number
}

interface AppState {
  // Current project
  currentProject: Project | null
  projects: Project[]
  
  // Map state
  selectedTool: 'rectangle' | 'polygon' | 'pan' | null
  isSelecting: boolean
  selectionArea: SelectionArea | null
  
  // Generation settings
  terrainResolution: 'low' | 'medium' | 'high' | 'ultra'
  buildingDensity: 'sparse' | 'normal' | 'dense'
  textureQuality: 'low' | 'medium' | 'high'
  
  // Export state
  isExporting: boolean
  exportProgress: number
  exportFormat: 'unreal' | 'unity' | 'godot' | 'blender' | 'fbx' | 'gltf' | null
  
  // UI state
  leftPanelOpen: boolean
  rightPanelOpen: boolean
  bottomPanelOpen: boolean
  
  // Actions
  setCurrentProject: (project: Project | null) => void
  addProject: (project: Project) => void
  setSelectionTool: (tool: 'rectangle' | 'polygon' | 'pan' | null) => void
  setIsSelecting: (selecting: boolean) => void
  setSelectionArea: (area: SelectionArea | null) => void
  setTerrainResolution: (resolution: 'low' | 'medium' | 'high' | 'ultra') => void
  setBuildingDensity: (density: 'sparse' | 'normal' | 'dense') => void
  setTextureQuality: (quality: 'low' | 'medium' | 'high') => void
  startExport: (format: 'unreal' | 'unity' | 'godot' | 'blender' | 'fbx' | 'gltf') => void
  updateExportProgress: (progress: number) => void
  completeExport: () => void
  toggleLeftPanel: () => void
  toggleRightPanel: () => void
  toggleBottomPanel: () => void
}

const mockProjects: Project[] = [
  {
    id: '1',
    name: 'San Francisco Downtown',
    location: 'San Francisco, CA',
    createdAt: new Date('2024-01-15'),
    area: 2.5,
    buildings: 847
  },
  {
    id: '2',
    name: 'Tokyo Shibuya District',
    location: 'Tokyo, Japan',
    createdAt: new Date('2024-02-20'),
    area: 4.2,
    buildings: 1523
  },
  {
    id: '3',
    name: 'Manhattan Financial',
    location: 'New York, NY',
    createdAt: new Date('2024-03-10'),
    area: 1.8,
    buildings: 612
  }
]

export const useStore = create<AppState>((set) => ({
  // Initial state
  currentProject: null,
  projects: mockProjects,
  
  selectedTool: null,
  isSelecting: false,
  selectionArea: null,
  
  terrainResolution: 'high',
  buildingDensity: 'normal',
  textureQuality: 'high',
  
  isExporting: false,
  exportProgress: 0,
  exportFormat: null,
  
  leftPanelOpen: true,
  rightPanelOpen: true,
  bottomPanelOpen: true,
  
  // Actions
  setCurrentProject: (project) => set({ currentProject: project }),
  
  addProject: (project) => set((state) => ({
    projects: [...state.projects, project],
    currentProject: project
  })),
  
  setSelectionTool: (tool) => set({ selectedTool: tool }),
  
  setIsSelecting: (selecting) => set({ isSelecting: selecting }),
  
  setSelectionArea: (area) => set({ selectionArea: area }),
  
  setTerrainResolution: (resolution) => set({ terrainResolution: resolution }),
  
  setBuildingDensity: (density) => set({ buildingDensity: density }),
  
  setTextureQuality: (quality) => set({ textureQuality: quality }),
  
  startExport: (format) => set({ 
    isExporting: true, 
    exportProgress: 0, 
    exportFormat: format 
  }),
  
  updateExportProgress: (progress) => set({ exportProgress: progress }),
  
  completeExport: () => set({ 
    isExporting: false, 
    exportProgress: 100,
    exportFormat: null 
  }),
  
  toggleLeftPanel: () => set((state) => ({ leftPanelOpen: !state.leftPanelOpen })),
  
  toggleRightPanel: () => set((state) => ({ rightPanelOpen: !state.rightPanelOpen })),
  
  toggleBottomPanel: () => set((state) => ({ bottomPanelOpen: !state.bottomPanelOpen }))
}))
