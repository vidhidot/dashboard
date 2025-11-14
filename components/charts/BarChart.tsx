'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import {
  getHighDPICanvasContext,
  clearCanvas,
  drawGrid,
  drawBar,
  scalePoint,
  calculateBounds,
  Point,
} from '@/lib/canvasUtils';
import { DataPoint } from '@/lib/dataGenerator';
import { requestAnimationFrameWithFPS } from '@/lib/performanceUtils';

interface BarChartProps {
  data: DataPoint[];
  color?: string;
  showGrid?: boolean;
  height?: number;
}

export function BarChart({
  data,
  color = 'hsl(var(--primary))',
  showGrid = true,
  height = 350,
}: BarChartProps) {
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

    // Convert to points
    const points: Point[] = data.map((d) => ({
      x: d.timestamp,
      y: d.value,
    }));

    // Calculate bounds
    const bounds = calculateBounds(points, 0.1);

    // Draw grid
    if (showGrid) {
      drawGrid(ctx, width, height, 10, 10);
    }

    // Calculate bar dimensions
    const barCount = points.length;
    const barWidth = Math.max(2, (width / barCount) * 0.8);
    const spacing = (width - barWidth * barCount) / (barCount + 1);

    // Draw bars
    points.forEach((point, i) => {
      const scaled = scalePoint(point, bounds, width, height);
      const x = spacing + i * (barWidth + spacing);
      const barHeight = height - scaled.y;
      const y = scaled.y;

      drawBar(ctx, x, y, barWidth, barHeight, color);
    });
  }, [data, dimensions, color, showGrid, height]);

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

