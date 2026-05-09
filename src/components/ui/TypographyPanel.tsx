import React from 'react';
import { Type, AlignLeft, AlignCenter, AlignRight, Bold, Italic } from 'lucide-react';
import { useCanvasStore } from '../../store/useCanvasStore';
import { Slider } from './Slider';
import { cn } from '../../lib/utils';

export const TypographyPanel: React.FC = () => {
  const { layers, activeLayerId, updateLayer } = useCanvasStore();
  const activeLayer = layers.find(l => l.id === activeLayerId);

  if (!activeLayer || activeLayer.type !== 'text') return null;

  const config = activeLayer.textConfig!;

  const updateConfig = (updates: Partial<typeof config>) => {
    updateLayer(activeLayerId!, {
      textConfig: { ...config, ...updates }
    });
  };

  return (
    <div className="absolute right-0 top-12 bottom-8 w-72 bg-bg-panel border-l border-border-subtle z-50 flex flex-col p-4 animate-in fade-in slide-in-from-right-4">
      <div className="flex items-center gap-2 mb-6 border-b border-border-subtle pb-3">
        <Type size={16} className="text-brand-primary" />
        <h3 className="font-display font-semibold text-sm">Typography</h3>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar pr-1">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-1.5">
            <label className="section-label">Content</label>
            <textarea 
              value={config.content}
              onChange={(e) => updateConfig({ content: e.target.value })}
              className="w-full bg-bg-elevated border border-border-subtle rounded-xl p-3 text-sm focus:border-brand-primary outline-none transition-colors min-h-[100px] resize-none"
              placeholder="Enter text..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <label className="section-label">Font Family</label>
              <select 
                value={config.fontFamily}
                onChange={(e) => updateConfig({ fontFamily: e.target.value })}
                className="bg-bg-elevated border border-border-subtle rounded-lg p-2 text-xs outline-none focus:border-brand-primary"
              >
                <option value="Inter">Inter</option>
                <option value="Outfit">Outfit</option>
                <option value="JetBrains Mono">Mono</option>
              </select>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="section-label">Weight</label>
              <select 
                value={config.fontWeight}
                onChange={(e) => updateConfig({ fontWeight: e.target.value })}
                className="bg-bg-elevated border border-border-subtle rounded-lg p-2 text-xs outline-none focus:border-brand-primary"
              >
                <option value="400">Regular</option>
                <option value="600">Semi Bold</option>
                <option value="700">Bold</option>
              </select>
            </div>
          </div>

          <Slider 
            label="Size" 
            value={config.fontSize} 
            min={8} max={200} 
            onChange={(v) => updateConfig({ fontSize: v })} 
            suffix="px" 
          />

          <div className="flex items-center justify-between p-1 bg-bg-elevated border border-border-subtle rounded-xl">
            {[
              { id: 'left', icon: <AlignLeft size={14}/> },
              { id: 'center', icon: <AlignCenter size={14}/> },
              { id: 'right', icon: <AlignRight size={14}/> },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => updateConfig({ align: item.id as any })}
                className={cn(
                  "p-2 rounded-lg transition-all flex-1 flex justify-center",
                  config.align === item.id ? "bg-brand-primary/10 text-brand-primary" : "text-text-dim hover:text-text-main"
                )}
              >
                {item.icon}
              </button>
            ))}
          </div>

          <Slider 
            label="Spacing" 
            value={config.letterSpacing} 
            min={-5} max={20} step={0.5}
            onChange={(v) => updateConfig({ letterSpacing: v })} 
          />
        </div>
      </div>
    </div>
  );
};
