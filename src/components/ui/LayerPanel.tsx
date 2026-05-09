import React from 'react';
import { Plus, Eye, EyeOff, Lock, Unlock, MoreVertical, Copy, Trash2, Layers, Type } from 'lucide-react';
import { useCanvasStore } from '../../store/useCanvasStore';
import { motion, Reorder } from 'motion/react';
import { cn } from '../../lib/utils';

export const LayerPanel: React.FC = () => {
  const { layers, activeLayerId, addLayer, removeLayer, setActiveLayer, updateLayer } = useCanvasStore();

  return (
    <div className="absolute right-0 top-12 bottom-8 w-72 bg-bg-panel border-l border-border-subtle z-50 flex flex-col">
      <div className="flex border-b border-border-subtle h-10">
        <button className="flex-1 text-[10px] font-bold uppercase tracking-widest text-brand-primary border-b-2 border-brand-primary bg-bg-elevated/50">Layers</button>
        <button className="flex-1 text-[10px] font-bold uppercase tracking-widest text-text-dim hover:text-text-main">Adjust</button>
        <button className="flex-1 text-[10px] font-bold uppercase tracking-widest text-text-dim hover:text-text-main">Assets</button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 custom-scrollbar flex flex-col gap-2">
        <Reorder.Group axis="y" values={layers} onReorder={(newOrder) => {
          const currentOrderIds = layers.map(l => l.id);
          const newOrderIds = newOrder.map(l => l.id);
          if (JSON.stringify(currentOrderIds) !== JSON.stringify(newOrderIds)) {
            useCanvasStore.setState({ layers: newOrder });
          }
        }}>
          {layers.map((layer) => (
            <Reorder.Item
              key={layer.id}
              value={layer}
              className={cn(
                "group relative p-2 rounded-lg cursor-default transition-all duration-200 border",
                activeLayerId === layer.id 
                  ? "bg-brand-primary/5 border-brand-primary/20 shadow-sm" 
                  : "bg-bg-elevated border-transparent hover:border-border-subtle"
              )}
              onClick={() => setActiveLayer(layer.id)}
            >
              <div className="flex items-center gap-2">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    updateLayer(layer.id, { visible: !layer.visible });
                  }}
                  className="text-text-dim hover:text-text-main"
                >
                  {layer.visible ? <Eye size={14} /> : <EyeOff size={14}/>}
                </button>
                
                <div className="w-10 h-10 rounded bg-black/40 border border-white/5 flex-shrink-0 flex items-center justify-center text-[10px] italic font-bold">
                  {layer.type === 'text' ? 'T' : ''}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className={cn("text-[11px] font-bold truncate", activeLayerId === layer.id ? "text-text-main" : "text-text-dim")}>
                    {layer.name}
                  </p>
                  <p className="text-[9px] text-text-dim uppercase tracking-wider">{layer.type} • {layer.blendMode}</p>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                   <button className="p-1 text-text-dim hover:text-text-main"><Lock size={12}/></button>
                   <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      removeLayer(layer.id);
                    }}
                    className="p-1 text-text-dim hover:text-red-400"
                   >
                    <Trash2 size={12}/>
                   </button>
                </div>
              </div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      <div className="p-4 border-t border-border-subtle bg-black/10">
        <div className="flex flex-col gap-3">
          <div className="flex justify-between section-label">
            <span>Opacity</span>
            <span>{Math.round((layers.find(l => l.id === activeLayerId)?.opacity || 1) * 100)}%</span>
          </div>
          <input 
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={layers.find(l => l.id === activeLayerId)?.opacity || 1}
            onChange={(e) => activeLayerId && updateLayer(activeLayerId, { opacity: parseFloat(e.target.value) })}
            className="w-full h-1 bg-border-subtle rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
        </div>
        
        <div className="flex items-center justify-between mt-4">
          <div className="flex gap-2">
            <button onClick={() => useCanvasStore.getState().addTextLayer()} className="p-1.5 text-text-dim hover:text-text-main hover:bg-bg-elevated rounded"><Type size={16}/></button>
            <button onClick={() => addLayer()} className="p-1.5 text-text-dim hover:text-text-main hover:bg-bg-elevated rounded"><Plus size={16}/></button>
          </div>
          <span className="text-[9px] text-brand-primary font-bold uppercase tracking-widest">Blending: {layers.find(l => l.id === activeLayerId)?.blendMode}</span>
        </div>
      </div>
    </div>
  );
};
