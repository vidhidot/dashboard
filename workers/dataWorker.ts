/**
 * Web Worker for data generation and aggregation
 */

export interface WorkerMessage {
  type: 'start' | 'stop' | 'pause' | 'resume' | 'config';
  payload?: any;
}

export interface DataBatch {
  timestamp: number;
  points: Array<{ timestamp: number; value: number; [key: string]: number }>;
}

let intervalId: number | null = null;
let isPaused = false;
let config = {
  interval: 100, // ms
  batchSize: 10,
  baseValue: 1000,
  variance: 200,
};

/**
 * Generate a batch of data points
 */
function generateBatch(): DataBatch {
  const points: Array<{ timestamp: number; value: number }> = [];
  const now = Date.now();

  for (let i = 0; i < config.batchSize; i++) {
    points.push({
      timestamp: now - (config.batchSize - i) * 10,
      value: Math.floor(
        config.baseValue + (Math.random() - 0.5) * config.variance * 2
      ),
    });
  }

  return {
    timestamp: now,
    points,
  };
}

/**
 * Start data generation
 */
function start() {
  if (intervalId !== null) return;

  const sendData = () => {
    if (!isPaused) {
      const batch = generateBatch();
      self.postMessage({
        type: 'data',
        payload: batch,
      });
    }
  };

  // Send initial batch
  sendData();

  // Set up interval
  intervalId = self.setInterval(sendData, config.interval);
}

/**
 * Stop data generation
 */
function stop() {
  if (intervalId !== null) {
    self.clearInterval(intervalId);
    intervalId = null;
  }
  isPaused = false;
}

/**
 * Pause data generation
 */
function pause() {
  isPaused = true;
}

/**
 * Resume data generation
 */
function resume() {
  isPaused = false;
}

/**
 * Update configuration
 */
function updateConfig(newConfig: Partial<typeof config>) {
  config = { ...config, ...newConfig };
}

// Listen for messages from main thread
self.addEventListener('message', (event: MessageEvent<WorkerMessage>) => {
  const { type, payload } = event.data;

  switch (type) {
    case 'start':
      start();
      break;
    case 'stop':
      stop();
      break;
    case 'pause':
      pause();
      break;
    case 'resume':
      resume();
      break;
    case 'config':
      updateConfig(payload);
      break;
    default:
      console.warn('Unknown message type:', type);
  }
});

// Export types for TypeScript
export type {};

