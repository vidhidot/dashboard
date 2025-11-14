'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import {
  getHighDPICanvasContext,
  clearCanvas,
  drawGrid,
  drawLine,
  drawArea,
  scalePoint,
  calculateBounds,
  Point,
} from '@/lib/canvasUtils';
import { downsampleData } from '@/lib/dataGenerator';
import { DataPoint } from '@/lib/dataGenerator';
import { requestAnimationFrameWithFPS } from '@/lib/performanceUtils';

interface LineChartProps {
  data: DataPoint[];
  color?: string;
  areaColor?: string;
  showGrid?: boolean;
  showArea?: boolean;
  height?: number;
}

export function LineChart({
  data,
  color = 'hsl(var(--primary))',
  areaColor = 'rgba(255, 255, 255, 0.1)',
  showGrid = true,
  showArea = false,
  height = 350,
}: LineChartProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height });

  // Update dimensions on resize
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
    const maxPoints = Math.floor(width / 2);
    const downsampled = downsampleData(data, maxPoints);

    // Convert to points
    const points: Point[] = downsampled.map((d, i) => ({
      x: d.timestamp,
      y: d.value,
    }));

    // Calculate bounds
    const bounds = calculateBounds(points, 0.1);

    // Scale points to canvas
    const scaledPoints = points.map((p) =>
      scalePoint(p, bounds, width, height)
    );

    // Draw grid
    if (showGrid) {
      drawGrid(ctx, width, height, 10, 10);
    }

    // Draw area
    if (showArea && scaledPoints.length > 0) {
      drawArea(ctx, scaledPoints, height, areaColor);
    }

    // Draw line
    if (scaledPoints.length > 0) {
      drawLine(ctx, scaledPoints, color, 2);
    }
  }, [data, dimensions, color, areaColor, showGrid, showArea, height]);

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

