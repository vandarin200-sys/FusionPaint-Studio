import React, { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useCanvasStore } from '../../store/useCanvasStore';
import { MousePointer2, ZoomIn, ZoomOut, RotateCcw, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export const BottomBar: React.FC = () => {
  const { brush, setBrush, zoom, rotation, setTransform, pan } = useCanvasStore();
  const [showColorPicker, setShowColorPicker] = useState(false);

  return (
    <div className="absolute bottom-12 left-1/4 flex items-center bg-bg-panel/95 backdrop-blur-xl border border-border-subtle rounded-2xl p-3 shadow-2xl space-x-6 z-50">
      <div className="flex items-center space-x-4 border-r border-border-subtle pr-6">
        <div className="relative">
          <button 
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-bg-main to-bg-elevated border border-white/10 shadow-inner flex items-center justify-center transition-transform active:scale-95"
            style={{ borderLeft: `4px solid ${brush.color}` }}
          >
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: brush.color }} />
          </button>
          
          <AnimatePresence>
            {showColorPicker && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.9 }}
                className="absolute bottom-14 left-0 p-4 bg-bg-panel border border-border-subtle rounded-2xl shadow-pro"
              >
                <HexColorPicker color={brush.color} onChange={(color) => setBrush({ color })} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col space-y-1">
          <span className="section-label">Size</span>
          <div className="flex items-center space-x-3">
             <div className="w-32 h-1 bg-bg-elevated rounded-full relative">
                <div 
                  className="absolute left-0 top-0 h-full bg-brand-primary rounded-full shadow-[0_0_8px_rgba(59,130,246,0.5)]" 
                  style={{ width: `${(brush.size/200)*100}%` }}
                />
                <input 
                  type="range" min="1" max="200" value={brush.size}
                  onChange={(e) => setBrush({ size: parseInt(e.target.value) })}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
             </div>
             <span className="text-[10px] font-mono text-white w-10">{brush.size}px</span>
          </div>
        </div>

        <div className="flex flex-col space-y-1">
          <span className="section-label">Flow</span>
          <div className="flex items-center space-x-3">
             <div className="w-24 h-1 bg-bg-elevated rounded-full relative">
                <div 
                  className="absolute left-0 top-0 h-full bg-text-dim rounded-full" 
                  style={{ width: `${brush.opacity*100}%` }}
                />
                <input 
                  type="range" min="0" max="1" step="0.01" value={brush.opacity}
                  onChange={(e) => setBrush({ opacity: parseFloat(e.target.value) })}
                  className="absolute inset-0 w-full opacity-0 cursor-pointer"
                />
             </div>
             <span className="text-[10px] font-mono text-white w-10">{Math.round(brush.opacity * 100)}%</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex items-center bg-black/30 rounded-lg p-1 border border-white/5">
          <button 
            onClick={() => setTransform(zoom - 0.2, rotation, pan)}
            className="p-1 text-text-dim hover:text-white"
          ><ZoomOut size={14} /></button>
          <span className="text-[10px] font-mono w-10 text-center text-text-dim uppercase tracking-wider">{Math.round(zoom * 100)}%</span>
          <button 
            onClick={() => setTransform(zoom + 0.2, rotation, pan)}
            className="p-1 text-text-dim hover:text-white"
          ><ZoomIn size={14} /></button>
        </div>
        
        <button 
          onClick={() => setTransform(1, 0, { x: 0, y: 0 })}
          className="p-1.5 text-text-dim hover:text-white transition-all"
        ><RotateCcw size={14} /></button>
      </div>
    </div>
  );
};
