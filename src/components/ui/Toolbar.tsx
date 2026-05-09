import React from 'react';
import { 
  Pencil, 
  Eraser, 
  MousePointer2, 
  Type, 
  Layers as LayersIcon, 
  Sparkle, 
  Settings2,
  Undo2,
  Redo2,
  Image as ImageIcon
} from 'lucide-react';
import { useCanvasStore } from '../../store/useCanvasStore';
import { ToolType } from '../../types/canvas';
import { cn } from '../../lib/utils';

interface ToolButtonProps {
  tool: ToolType;
  icon: React.ReactNode;
  active: boolean;
  onClick: () => void;
}

const ToolButton: React.FC<ToolButtonProps> = ({ icon, active, onClick }) => (
  <button
    onClick={onClick}
    className={cn(
      "p-3 rounded-xl transition-all duration-200 group relative",
      active ? "bg-brand-primary text-white shadow-lg scale-110" : "text-slate-400 hover:bg-white/10 hover:text-white"
    )}
  >
    {icon}
  </button>
);

export const Toolbar: React.FC = () => {
  const { tool, setTool } = useCanvasStore();

  const tools: { id: ToolType; icon: any }[] = [
    { id: 'brush', icon: <Pencil size={24} /> },
    { id: 'eraser', icon: <Eraser size={24} /> },
    { id: 'transform', icon: <MousePointer2 size={24} /> },
    { id: 'text', icon: <Type size={24} /> },
    { id: 'picker', icon: <ImageIcon size={24} /> },
    { id: 'wand', icon: <Sparkle size={24} /> },
  ];

  return (
    <div className="absolute left-0 top-12 bottom-8 w-16 bg-bg-panel border-r border-border-subtle flex flex-col items-center py-4 gap-4 z-50">
      <div className="flex flex-col gap-2 mb-4 border-b border-border-subtle pb-4 w-full px-2">
        <button className="p-2 text-text-dim hover:text-text-main transition-colors flex justify-center"><Undo2 size={16}/></button>
        <button className="p-2 text-text-dim hover:text-text-main transition-colors flex justify-center"><Redo2 size={16}/></button>
      </div>

      {tools.map((t) => (
        <button
          key={t.id}
          onClick={() => setTool(t.id)}
          className={cn(
            "tool-button",
            tool === t.id 
              ? "bg-brand-primary/10 text-brand-primary border border-brand-primary/30 shadow-[0_0_15px_rgba(59,130,246,0.2)]" 
              : "text-text-dim hover:bg-bg-elevated hover:text-text-main"
          )}
        >
          {React.cloneElement(t.icon as React.ReactElement, { size: 20 })}
        </button>
      ))}

      <div className="mt-auto border-t border-border-subtle pt-4 w-full px-2">
        <button className="tool-button text-text-dim hover:bg-bg-elevated transition-all mx-auto"><Settings2 size={20}/></button>
      </div>
    </div>
  );
};
