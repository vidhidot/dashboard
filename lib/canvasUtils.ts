/**
 * Canvas rendering utilities
 */

export interface Point {
  x: number;
  y: number;
}

export interface Bounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/**
 * Calculate bounds from data points
 */
export function calculateBounds(
  data: Array<{ x: number; y: number }>,
  padding: number = 0.1
): Bounds {
  if (data.length === 0) {
    return { minX: 0, maxX: 100, minY: 0, maxY: 100 };
  }

  const xs = data.map((p) => p.x);
  const ys = data.map((p) => p.y);

  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);

  const xRange = maxX - minX;
  const yRange = maxY - minY;

  return {
    minX: minX - xRange * padding,
    maxX: maxX + xRange * padding,
    minY: minY - yRange * padding,
    maxY: maxY + yRange * padding,
  };
}

/**
 * Scale point from data space to canvas space
 */
export function scalePoint(
  point: Point,
  bounds: Bounds,
  canvasWidth: number,
  canvasHeight: number
): Point {
  const xRange = bounds.maxX - bounds.minX;
  const yRange = bounds.maxY - bounds.minY;

  const x = ((point.x - bounds.minX) / xRange) * canvasWidth;
  const y = canvasHeight - ((point.y - bounds.minY) / yRange) * canvasHeight;

  return { x, y };
}

/**
 * Clear canvas
 */
export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
): void {
  ctx.clearRect(0, 0, width, height);
}

/**
 * Draw grid lines
 */
export function drawGrid(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  xSteps: number = 10,
  ySteps: number = 10,
  color: string = 'rgba(255, 255, 255, 0.1)'
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;

  // Vertical lines
  for (let i = 0; i <= xSteps; i++) {
    const x = (i / xSteps) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }

  // Horizontal lines
  for (let i = 0; i <= ySteps; i++) {
    const y = (i / ySteps) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
}

/**
 * Draw line path
 */
export function drawLine(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  color: string = '#ffffff',
  lineWidth: number = 2
): void {
  if (points.length === 0) return;

  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);

  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i].x, points[i].y);
  }

  ctx.stroke();
}

/**
 * Draw area under line
 */
export function drawArea(
  ctx: CanvasRenderingContext2D,
  points: Point[],
  baseline: number,
  color: string = 'rgba(255, 255, 255, 0.2)'
): void {
  if (points.length === 0) return;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0].x, baseline);

  for (const point of points) {
    ctx.lineTo(point.x, point.y);
  }

  ctx.lineTo(points[points.length - 1].x, baseline);
  ctx.closePath();
  ctx.fill();
}

/**
 * Draw bar
 */
export function drawBar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  color: string = '#ffffff'
): void {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}

/**
 * Get high DPI canvas context
 */
export function getHighDPICanvasContext(
  canvas: HTMLCanvasElement
): { ctx: CanvasRenderingContext2D; dpr: number } {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not get canvas context');
  }

  ctx.scale(dpr, dpr);
  canvas.style.width = `${rect.width}px`;
  canvas.style.height = `${rect.height}px`;

  return { ctx, dpr };
}

/**
 * Find nearest point to mouse position
 */
export function findNearestPoint(
  points: Point[],
  mouseX: number,
  mouseY: number,
  threshold: number = 10
): Point | null {
  let nearest: Point | null = null;
  let minDistance = threshold;

  for (const point of points) {
    const distance = Math.sqrt(
      Math.pow(point.x - mouseX, 2) + Math.pow(point.y - mouseY, 2)
    );

    if (distance < minDistance) {
      minDistance = distance;
      nearest = point;
    }
  }

  return nearest;
}

