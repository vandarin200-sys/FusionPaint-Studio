import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useGesture } from '@use-gesture/react';
import { motion } from 'motion/react';
import { useCanvasStore } from '../../store/useCanvasStore';
import { LayerCanvas } from './LayerCanvas';

export const InfiniteCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const drawingCanvasRef = useRef<HTMLCanvasElement>(null);
  const layerRefs = useRef<{ [key: string]: HTMLCanvasElement | null }>({});
  
  const { 
    layers, 
    activeLayerId, 
    tool, 
    brush, 
    zoom, 
    rotation, 
    pan,
    setTransform 
  } = useCanvasStore();

  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getDrawingContext = useCallback(() => {
    if (!activeLayerId) return null;
    const canvas = layerRefs.current[activeLayerId];
    return canvas?.getContext('2d');
  }, [activeLayerId]);

  const startDrawing = (e: React.PointerEvent) => {
    if (tool !== 'brush' && tool !== 'eraser') return;
    setIsDrawing(true);
    
    const ctx = getDrawingContext();
    if (!ctx) return;

    const rect = drawingCanvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / zoom;
    const y = (e.clientY - rect.top) / zoom;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brush.size;
    ctx.strokeStyle = tool === 'eraser' ? 'rgba(0,0,0,1)' : brush.color;
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.globalAlpha = brush.opacity;
  };

  const draw = (e: React.PointerEvent) => {
    if (!isDrawing) return;
    
    const ctx = getDrawingContext();
    if (!ctx) return;

    const rect = drawingCanvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = (e.clientX - rect.left) / zoom;
    const y = (e.clientY - rect.top) / zoom;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const ctx = getDrawingContext();
    if (ctx) ctx.closePath();
  };

  // Gestures for pan and zoom
  useGesture({
    onDrag: ({ offset: [x, y], event }) => {
      if ((event as any).button === 1 || tool === 'transform') {
        setTransform(zoom, rotation, { x, y });
      }
    },
    onPinch: ({ offset: [d, r] }) => {
      setTransform(d, r, pan);
    },
  }, {
    target: containerRef,
    drag: { from: () => [pan.x, pan.y] },
    pinch: { from: () => [zoom, rotation] }
  });

  return (
    <div 
      ref={containerRef}
      className="relative w-full h-full bg-[#050505] overflow-hidden cursor-crosshair touch-none"
      onPointerDown={startDrawing}
      onPointerMove={draw}
      onPointerUp={stopDrawing}
      onPointerLeave={stopDrawing}
    >
      <motion.div
        className="relative shadow-[0_0_100px_rgba(0,0,0,0.8)] bg-white overflow-hidden"
        style={{
          width: 3000, // Large "Infinite" feel
          height: 3000,
          left: '50%',
          top: '50%',
          translateX: pan.x - 1500,
          translateY: pan.y - 1500,
          scale: zoom,
          rotate: rotation,
        }}
      >
        {/* Render Layers backwards (bottom to top) */}
        {layers.slice().reverse().map((layer) => (
          <React.Fragment key={layer.id}>
            {layer.type === 'text' ? (
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  opacity: layer.opacity,
                  visibility: layer.visible ? 'visible' : 'hidden',
                  zIndex: 1,
                  mixBlendMode: layer.blendMode as any,
                }}
              >
                <div
                  style={{
                    fontSize: layer.textConfig?.fontSize,
                    fontFamily: layer.textConfig?.fontFamily,
                    fontWeight: layer.textConfig?.fontWeight,
                    color: layer.textConfig?.color,
                    textAlign: layer.textConfig?.align,
                    letterSpacing: `${layer.textConfig?.letterSpacing}px`,
                    whiteSpace: 'pre-wrap',
                  }}
                >
                  {layer.textConfig?.content}
                </div>
              </div>
            ) : (
              <LayerCanvas
                layer={layer}
                isActive={layer.id === activeLayerId}
                width={3000}
                height={3000}
                ref={(el) => (layerRefs.current[layer.id] = el)}
              />
            )}
          </React.Fragment>
        ))}
        
        {/* Drawing Overlay (for current stroke preview) */}
        <canvas
          ref={drawingCanvasRef}
          width={3000}
          height={3000}
          className="absolute inset-0 pointer-events-none z-10"
        />
      </motion.div>
    </div>
  );
};
