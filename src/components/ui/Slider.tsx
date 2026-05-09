import React from 'react';
import { cn } from '../../lib/utils';

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (val: number) => void;
  suffix?: string;
}

export const Slider: React.FC<SliderProps> = ({ label, value, min, max, step = 1, onChange, suffix = '' }) => (
  <div className="flex flex-col gap-1.5 mb-4">
    <div className="flex justify-between items-center">
      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{label}</span>
      <span className="text-xs font-mono text-slate-300">{value}{suffix}</span>
    </div>
    <input 
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(parseFloat(e.target.value))}
      className="w-full h-1.5 bg-white/5 rounded-lg appearance-none cursor-pointer accent-brand-primary hover:accent-brand-secondary transition-all"
    />
  </div>
);
