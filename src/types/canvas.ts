export type ToolType = 'brush' | 'eraser' | 'smudge' | 'blur' | 'bucket' | 'text' | 'transform' | 'lasso' | 'wand' | 'picker';

export type BlendMode = 
  | 'normal' 
  | 'multiply' 
  | 'screen' 
  | 'overlay' 
  | 'soft-light' 
  | 'hard-light' 
  | 'color-dodge' 
  | 'linear-burn';

export interface Layer {
  id: string;
  name: string;
  visible: boolean;
  opacity: number;
  blendMode: BlendMode;
  locked: boolean;
  type: 'raster' | 'vector' | 'text' | 'group';
  parentId?: string;
  textConfig?: {
    content: string;
    fontSize: number;
    fontFamily: string;
    fontWeight: string;
    color: string;
    align: 'left' | 'center' | 'right';
    letterSpacing: number;
    lineHeight: number;
  };
}

export interface BrushSettings {
  size: number;
  opacity: number;
  hardness: number;
  color: string;
  spacing: number;
  stabilization: number;
}

export interface CanvasState {
  layers: Layer[];
  activeLayerId: string | null;
  tool: ToolType;
  brush: BrushSettings;
  zoom: number;
  rotation: number;
  pan: { x: number; y: number };
}
