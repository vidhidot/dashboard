'use client';

import React, { useRef, useEffect, useCallback, useState } from 'react';
import {
  getHighDPICanvasContext,
  clearCanvas,
} from '@/lib/canvasUtils';
import { ChartDataPoint } from '@/components/providers/DataProvider';
import { requestAnimationFrameWithFPS } from '@/lib/performanceUtils';

interface HeatmapProps {
  data: ChartDataPoint[];
  height?: number;
}

export function Heatmap({ data, height = 350 }: HeatmapProps) {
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

    // Group data by hour and day
    const hours = Array.from({ length: 24 }, (_, i) => i);
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    // Find min/max values for color scaling
    const values = data.map((d) => Number(d.value) || 0);
    const minValue = Math.min(...values);
    const maxValue = Math.max(...values);
    const range = maxValue - minValue || 1;

    // Calculate cell dimensions
    const cellWidth = width / 24;
    const cellHeight = height / 7;

    // Draw heatmap cells
    days.forEach((day, dayIndex) => {
      hours.forEach((hour, hourIndex) => {
        const cellData = data.find(
          (d) => d.day === day && Number(d.hour) === hour
        );
        const value = cellData ? Number(cellData.value) || 0 : 0;
        const intensity = (value - minValue) / range;

        // Color gradient from dark to bright
        const hue = 200;
        const saturation = 100;
        const lightness = 30 + intensity * 50;
        const color = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

        const x = hourIndex * cellWidth;
        const y = dayIndex * cellHeight;

        ctx.fillStyle = color;
        ctx.fillRect(x, y, cellWidth, cellHeight);
      });
    });
  }, [data, dimensions, height]);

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

