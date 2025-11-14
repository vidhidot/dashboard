'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import {
  getHighDPICanvasContext,
  clearCanvas,
  drawGrid,
  scalePoint,
  calculateBounds,
  Point,
} from '@/lib/canvasUtils';
import { downsampleData } from '@/lib/dataGenerator';
import { DataPoint } from '@/lib/dataGenerator';
import { requestAnimationFrameWithFPS } from '@/lib/performanceUtils';

interface ScatterPlotProps {
  data: DataPoint[];
  color?: string;
  pointSize?: number;
  showGrid?: boolean;
  height?: number;
}

export function ScatterPlot({
  data,
  color = 'hsl(var(--primary))',
  pointSize = 4,
  showGrid = true,
  height = 350,
}: ScatterPlotProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height });

  // Update dimensions
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: containerRef.current.offsetWidth,
          height,
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [height]);

  // Render chart
  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || data.length === 0) return;

    const { ctx } = getHighDPICanvasContext(canvas);
    const { width, height } = dimensions;

    if (width === 0 || height === 0) return;

    clearCanvas(ctx, width, height);

    // Downsample for performance
    const maxPoints = Math.floor(width / 3);
    const downsampled = downsampleData(data, maxPoints);

    // Convert to points
    const points: Point[] = downsampled.map((d) => ({
      x: d.timestamp,
      y: d.value,
    }));

    // Calculate bounds
    const bounds = calculateBounds(points, 0.1);

    // Draw grid
    if (showGrid) {
      drawGrid(ctx, width, height, 10, 10);
    }

    // Draw points
    ctx.fillStyle = color;
    points.forEach((point) => {
      const scaled = scalePoint(point, bounds, width, height);
      ctx.beginPath();
      ctx.arc(scaled.x, scaled.y, pointSize, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [data, dimensions, color, pointSize, showGrid, height]);

  // Animate render
  useEffect(() => {
    const animate = () => {
      render();
      animationFrameRef.current = requestAnimationFrameWithFPS(() => {
        animate();
      });
    };

    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [render]);

  return (
    <div ref={containerRef} className="w-full" style={{ height: `${height}px` }}>
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{ display: 'block' }}
      />
    </div>
  );
}

