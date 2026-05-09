import React, { useState } from 'react';
import { Sparkles, Image as ImageIcon, Eraser, Maximize, Zap, Wand2 } from 'lucide-react';
import { geminiService } from '../../services/geminiService';
import { useCanvasStore } from '../../store/useCanvasStore';

export const AIPanel: React.FC = () => {
  const { activeLayerId } = useCanvasStore();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleAIAction = async (action: string) => {
    setLoading(true);
    try {
      const tip = await geminiService.getAITips(`Act as a pro artist. Help me with: ${action}`);
      setResult(tip);
    } catch (e) {
      setResult("AI Error. Check connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="absolute left-16 top-12 bottom-8 w-80 bg-bg-panel border-r border-border-subtle z-50 flex flex-col p-5 animate-in slide-in-from-left-4">
      <div className="flex items-center gap-2 mb-6 border-b border-border-subtle pb-4">
        <Sparkles size={16} className="text-brand-primary" />
        <h3 className="font-display font-semibold text-sm">AI Creative Lab</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        {[
          { id: 'rembg', label: 'Remove BG', icon: <Eraser size={14}/> },
          { id: 'upscale', label: 'AI Upscale', icon: <Maximize size={14}/> },
          { id: 'recolor', label: 'Recolor', icon: <Zap size={14}/> },
          { id: 'anime', label: 'Anime Style', icon: <Wand2 size={14}/> },
        ].map(btn => (
          <button 
            key={btn.id}
            onClick={() => handleAIAction(btn.label)}
            className="flex flex-col items-center gap-3 p-4 bg-bg-elevated hover:bg-bg-elevated/80 rounded-2xl transition-all border border-border-subtle group"
          >
            <div className="p-2.5 bg-brand-primary/5 group-hover:bg-brand-primary/10 rounded-xl text-brand-primary transition-colors">
              {btn.icon}
            </div>
            <span className="text-[10px] font-bold text-text-dim group-hover:text-text-main transition-colors uppercase tracking-wider">{btn.label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-hidden flex flex-col">
        <label className="section-label mb-3">AI Suggestions & Logs</label>
        <div className="flex-1 bg-black/20 rounded-2xl p-4 border border-border-subtle custom-scrollbar overflow-y-auto">
          {loading ? (
            <div className="flex items-center gap-3 text-xs text-brand-primary animate-pulse italic">
              <div className="w-1.5 h-1.5 bg-brand-primary rounded-full" />
              Processing request...
            </div>
          ) : (
            <div className="text-xs text-text-dim leading-relaxed font-mono">
              {result || "Waiting for user input. Select an AI process from the laboratory grid above to enhance your current project."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
