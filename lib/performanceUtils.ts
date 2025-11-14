/**
 * Performance monitoring utilities
 */

export interface PerformanceMetrics {
  fps: number;
  memoryMB: number;
  dataPoints: number;
  renderTime: number;
}

class PerformanceMonitor {
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 0;
  private fpsHistory: number[] = [];
  private readonly maxHistorySize = 60;

  /**
   * Calculate FPS
   */
  tick(): number {
    this.frameCount++;
    const now = performance.now();
    const elapsed = now - this.lastTime;

    if (elapsed >= 1000) {
      this.fps = Math.round((this.frameCount * 1000) / elapsed);
      this.fpsHistory.push(this.fps);
      if (this.fpsHistory.length > this.maxHistorySize) {
        this.fpsHistory.shift();
      }
      this.frameCount = 0;
      this.lastTime = now;
    }

    return this.fps;
  }

  /**
   * Get current FPS
   */
  getFPS(): number {
    return this.fps;
  }

  /**
   * Get average FPS over history
   */
  getAverageFPS(): number {
    if (this.fpsHistory.length === 0) return 0;
    const sum = this.fpsHistory.reduce((a, b) => a + b, 0);
    return Math.round(sum / this.fpsHistory.length);
  }

  /**
   * Get memory usage in MB
   */
  getMemoryUsage(): number {
    if ('memory' in performance) {
      const memory = (performance as any).memory;
      return Math.round(memory.usedJSHeapSize / 1048576);
    }
    return 0;
  }

  /**
   * Measure render time
   */
  measureRender<T>(fn: () => T): { result: T; time: number } {
    const start = performance.now();
    const result = fn();
    const time = performance.now() - start;
    return { result, time };
  }

  /**
   * Reset counters
   */
  reset(): void {
    this.frameCount = 0;
    this.lastTime = performance.now();
    this.fps = 0;
    this.fpsHistory = [];
  }
}

export const performanceMonitor = new PerformanceMonitor();

/**
 * Request animation frame with FPS tracking
 */
export function requestAnimationFrameWithFPS(
  callback: (fps: number) => void
): number {
  return requestAnimationFrame(() => {
    const fps = performanceMonitor.tick();
    callback(fps);
  });
}

