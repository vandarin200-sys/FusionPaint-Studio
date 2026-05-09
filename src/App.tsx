import React from 'react';
import { InfiniteCanvas } from './components/editor/InfiniteCanvas';
import { Toolbar } from './components/ui/Toolbar';
import { LayerPanel } from './components/ui/LayerPanel';
import { BottomBar } from './components/ui/BottomBar';
import { TypographyPanel } from './components/ui/TypographyPanel';
import { AIPanel } from './components/ui/AIPanel';
import { Sparkle, Crown, Share2, Download, Settings } from 'lucide-react';
import { useCanvasStore } from './store/useCanvasStore';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="relative w-screen h-screen bg-bg-main overflow-hidden text-text-main flex flex-col">
      {/* Header */}
      <header className="h-12 bg-bg-panel border-b border-border-subtle flex items-center justify-between px-4 z-[60]">
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-brand-primary rounded-md flex items-center justify-center font-bold text-xs text-white">F</div>
            <span className="font-display font-semibold tracking-tight text-sm">FusionPaint Studio <span className="text-text-dim text-[10px] font-normal ml-1">v4.0</span></span>
          </div>
          <div className="h-4 w-[1px] bg-border-subtle"></div>
          <div className="flex space-x-4 text-text-dim font-mono">
            <span className="text-[10px] uppercase tracking-wider">3000 x 3000 px</span>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-bg-elevated rounded-md border border-border-subtle">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.4)] animate-pulse" />
            <span className="text-[10px] text-text-dim uppercase tracking-wider font-bold">Cloud Sync</span>
          </div>
          <button 
            onClick={() => {
              const firstCanvas = document.querySelector('canvas');
              if (firstCanvas) {
                const link = document.createElement('a');
                link.download = 'fusionpaint-artwork.png';
                link.href = firstCanvas.toDataURL();
                link.click();
              }
            }}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white text-[10px] font-bold px-4 py-1.5 rounded-full transition-all active:scale-95 shadow-lg shadow-brand-primary/20"
          >
            EXPORT
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden relative">
        <main className="flex-1 relative bg-[#0f0f0f] flex items-center justify-center overflow-hidden">
          {/* Subtle Grid Background */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#FFF 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
          <InfiniteCanvas />
        </main>
        
        <Toolbar />
        <LayerPanel />
        <TypographyPanel />
        <AIPanel />
        <BottomBar />
      </div>

      {/* Footer / Status Bar */}
      <footer className="h-8 bg-bg-panel border-t border-border-subtle flex items-center justify-between px-4 text-[9px] text-text-dim font-medium tracking-wide uppercase z-[60]">
        <div className="flex space-x-6">
          <div className="flex items-center space-x-1.5 text-brand-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse"></span>
            <span>GPU Accelerated • 120 FPS</span>
          </div>
          <span>Memory: 1.2 GB / 16 GB</span>
        </div>
        <div className="flex space-x-4">
          <span>v4.0 Early Access</span>
        </div>
      </footer>
    </div>
  );
}
