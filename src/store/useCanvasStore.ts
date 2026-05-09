import { create } from 'zustand';
import { CanvasState, Layer, BrushSettings, ToolType } from '../types/canvas';

interface CanvasStore extends CanvasState {
  setTool: (tool: ToolType) => void;
  setBrush: (brush: Partial<BrushSettings>) => void;
  addLayer: (name?: string) => void;
  removeLayer: (id: string) => void;
  setActiveLayer: (id: string) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  setTransform: (zoom: number, rotation: number, pan: { x: number; y: number }) => void;
  reorderLayers: (fromIdx: number, toIdx: number) => void;
  addTextLayer: () => void;
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  // ... existing
  addTextLayer: () => set((state) => {
    const newLayer: Layer = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Text ${state.layers.length + 1}`,
      visible: true,
      opacity: 1,
      blendMode: 'normal',
      locked: false,
      type: 'text',
      textConfig: {
        content: 'New Text Layer',
        fontSize: 48,
        fontFamily: 'Inter',
        fontWeight: '600',
        color: '#ffffff',
        align: 'center',
        letterSpacing: 0,
        lineHeight: 1.2,
      }
    };
    return { 
      layers: [newLayer, ...state.layers],
      activeLayerId: newLayer.id 
    };
  }),
  layers: [
    {
      id: 'background',
      name: 'Background',
      visible: true,
      opacity: 1,
      blendMode: 'normal',
      locked: false,
      type: 'raster',
    },
  ],
  activeLayerId: 'background',
  tool: 'brush',
  brush: {
    size: 20,
    opacity: 1,
    hardness: 0.5,
    color: '#000000',
    spacing: 0.1,
    stabilization: 5,
  },
  zoom: 1,
  rotation: 0,
  pan: { x: 0, y: 0 },

  setTool: (tool) => set({ tool }),
  setBrush: (brush) => set((state) => ({ brush: { ...state.brush, ...brush } })),
  
  addLayer: (name) => set((state) => {
    const newLayer: Layer = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || `Layer ${state.layers.length + 1}`,
      visible: true,
      opacity: 1,
      blendMode: 'normal',
      locked: false,
      type: 'raster',
    };
    return { 
      layers: [newLayer, ...state.layers],
      activeLayerId: newLayer.id 
    };
  }),

  removeLayer: (id) => set((state) => ({
    layers: state.layers.filter((l) => l.id !== id),
    activeLayerId: state.activeLayerId === id 
      ? state.layers.find((l) => l.id !== id)?.id || null
      : state.activeLayerId
  })),

  setActiveLayer: (id) => set({ activeLayerId: id }),

  updateLayer: (id, updates) => set((state) => ({
    layers: state.layers.map((l) => l.id === id ? { ...l, ...updates } : l)
  })),

  setTransform: (zoom, rotation, pan) => set({ zoom, rotation, pan }),

  reorderLayers: (fromIdx, toIdx) => set((state) => {
    const newLayers = [...state.layers];
    const [removed] = newLayers.splice(fromIdx, 1);
    newLayers.splice(toIdx, 0, removed);
    return { layers: newLayers };
  }),
}));
