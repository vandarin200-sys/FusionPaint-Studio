import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Layer } from '../../types/canvas';

interface LayerCanvasProps {
  layer: Layer;
  isActive: boolean;
  width: number;
  height: number;
}

export const LayerCanvas = forwardRef<HTMLCanvasElement, LayerCanvasProps>(
  ({ layer, isActive, width, height }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useImperativeHandle(ref, () => canvasRef.current!);

    return (
      <canvas
        ref={canvasRef}
        id={`layer-${layer.id}`}
        width={width}
        height={height}
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: layer.opacity,
          visibility: layer.visible ? 'visible' : 'hidden',
          mixBlendMode: layer.blendMode as any,
          zIndex: 1,
        }}
      />
    );
  }
);
