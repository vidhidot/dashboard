export interface DataPoint {
  timestamp: number;
  value: number;
  [key: string]: number | string;
}

export interface ChartDataPoint {
  timestamp: string;
  [key: string]: string | number;
}

/**
 * Generate a single data point with random value
 */
export function generateDataPoint(
  baseValue: number = 1000,
  variance: number = 200,
  timestamp?: number
): DataPoint {
  return {
    timestamp: timestamp || Date.now(),
    value: Math.floor(baseValue + (Math.random() - 0.5) * variance * 2),
  };
}

/**
 * Generate multiple data points for time series
 */
export function generateTimeSeriesData(
  count: number,
  baseValue: number = 1000,
  variance: number = 200,
  intervalMs: number = 1000
): DataPoint[] {
  const now = Date.now();
  const data: DataPoint[] = [];
  
  for (let i = count - 1; i >= 0; i--) {
    data.push(
      generateDataPoint(
        baseValue,
        variance,
        now - i * intervalMs
      )
    );
  }
  
  return data;
}

/**
 * Generate data for multiple metrics
 */
export function generateMultiMetricData(
  count: number,
  metrics: string[],
  baseValues: Record<string, number> = {},
  variances: Record<string, number> = {}
): ChartDataPoint[] {
  const now = Date.now();
  const data: ChartDataPoint[] = [];
  
  for (let i = count - 1; i >= 0; i--) {
    const timestamp = new Date(now - i * 1000).toISOString();
    const point: ChartDataPoint = { timestamp };
    
    metrics.forEach((metric) => {
      const base = baseValues[metric] || 500;
      const variance = variances[metric] || 200;
      point[metric] = Math.floor(base + (Math.random() - 0.5) * variance * 2);
    });
    
    data.push(point);
  }
  
  return data;
}

/**
 * Downsample data for performance
 */
export function downsampleData<T extends { timestamp: number | string }>(
  data: T[],
  maxPoints: number
): T[] {
  if (data.length <= maxPoints) return data;
  
  const step = Math.ceil(data.length / maxPoints);
  const downsampled: T[] = [];
  
  for (let i = 0; i < data.length; i += step) {
    downsampled.push(data[i]);
  }
  
  // Always include the last point
  if (downsampled[downsampled.length - 1] !== data[data.length - 1]) {
    downsampled.push(data[data.length - 1]);
  }
  
  return downsampled;
}

