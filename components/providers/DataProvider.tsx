'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import { DataPoint } from '@/lib/dataGenerator';

export interface ChartDataPoint {
  timestamp: string;
  [key: string]: string | number;
}

export interface KPIData {
  id: string;
  title: string;
  value: number;
  unit: string;
  change: number;
  status: 'good' | 'warning' | 'critical';
  icon: string;
}

export interface TableRow {
  id: string;
  name: string;
  status: string;
  value: number;
  change: number;
  timestamp: string;
  category: string;
  priority: string;
}

interface DataContextType {
  // Data
  dataPoints: DataPoint[];
  kpiData: KPIData[];
  tableData: TableRow[];
  
  // Worker state
  isWorkerActive: boolean;
  isPaused: boolean;
  
  // Controls
  startWorker: () => void;
  stopWorker: () => void;
  pauseWorker: () => void;
  resumeWorker: () => void;
  
  // UI State
  selectedMetrics: string[];
  toggleMetric: (metric: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

const MAX_DATA_POINTS = 20000;

export function DataProvider({ children }: { children: ReactNode }) {
  const [dataPoints, setDataPoints] = useState<DataPoint[]>([]);
  const [kpiData, setKpiData] = useState<KPIData[]>([]);
  const [tableData, setTableData] = useState<TableRow[]>([]);
  const [isWorkerActive, setIsWorkerActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>([
    'revenue',
    'users',
    'sessions',
  ]);
  const [searchQuery, setSearchQuery] = useState('');

  const workerRef = useRef<Worker | null>(null);

  // Initialize worker
  useEffect(() => {
    if (typeof window !== 'undefined' && 'Worker' in window) {
      try {
        // In Next.js, we need to use a different approach for Web Workers
        // We'll create the worker inline or use a public file
        const workerCode = `
          let intervalId = null;
          let isPaused = false;
          let config = {
            interval: 100,
            batchSize: 10,
            baseValue: 1000,
            variance: 200,
          };

          function generateBatch() {
            const points = [];
            const now = Date.now();
            for (let i = 0; i < config.batchSize; i++) {
              points.push({
                timestamp: now - (config.batchSize - i) * 10,
                value: Math.floor(config.baseValue + (Math.random() - 0.5) * config.variance * 2),
              });
            }
            return { timestamp: now, points };
          }

          self.addEventListener('message', (event) => {
            const { type, payload } = event.data;
            switch (type) {
              case 'start':
                if (intervalId === null) {
                  const sendData = () => {
                    if (!isPaused) {
                      const batch = generateBatch();
                      self.postMessage({ type: 'data', payload: batch });
                    }
                  };
                  sendData();
                  intervalId = self.setInterval(sendData, config.interval);
                }
                break;
              case 'stop':
                if (intervalId !== null) {
                  self.clearInterval(intervalId);
                  intervalId = null;
                }
                isPaused = false;
                break;
              case 'pause':
                isPaused = true;
                break;
              case 'resume':
                isPaused = false;
                break;
              case 'config':
                config = { ...config, ...payload };
                break;
            }
          });
        `;
        
        const blob = new Blob([workerCode], { type: 'application/javascript' });
        const worker = new Worker(URL.createObjectURL(blob));

      worker.onmessage = (event) => {
        if (event.data.type === 'data') {
          const batch = event.data.payload;
          setDataPoints((prev) => {
            const updated = [...prev, ...batch.points];
            // Keep only last MAX_DATA_POINTS
            if (updated.length > MAX_DATA_POINTS) {
              return updated.slice(-MAX_DATA_POINTS);
            }
            return updated;
          });
        }
      };

      worker.onerror = (error) => {
        console.error('Worker error:', error);
      };

      workerRef.current = worker;

      return () => {
        worker.terminate();
      };
    } catch (error) {
      console.error('Failed to create worker:', error);
    }
    }
  }, []);

  // Generate initial KPI data
  useEffect(() => {
    setKpiData([
      {
        id: 'revenue',
        title: 'Total Revenue',
        value: 284750,
        unit: '$',
        change: 12.5,
        status: 'good',
        icon: 'DollarSign',
      },
      {
        id: 'users',
        title: 'Active Users',
        value: 8429,
        unit: '',
        change: 5.2,
        status: 'good',
        icon: 'Users',
      },
      {
        id: 'sessions',
        title: 'Sessions',
        value: 34521,
        unit: '',
        change: -2.4,
        status: 'warning',
        icon: 'Activity',
      },
      {
        id: 'conversion',
        title: 'Conversion Rate',
        value: 3.2,
        unit: '%',
        change: -8.1,
        status: 'critical',
        icon: 'TrendingUp',
      },
    ]);
  }, []);

  // Generate initial table data
  useEffect(() => {
    const statuses = ['Active', 'Pending', 'Completed', 'Failed'];
    const categories = ['Sales', 'Marketing', 'Support', 'Development', 'Operations'];
    const priorities = ['High', 'Medium', 'Low'];

    const data: TableRow[] = Array.from({ length: 10000 }, (_, i) => ({
      id: `row-${i}`,
      name: `Item ${i + 1}`,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      value: Math.floor(Math.random() * 10000) + 100,
      change: (Math.random() - 0.5) * 20,
      timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 3600000).toISOString(),
      category: categories[Math.floor(Math.random() * categories.length)],
      priority: priorities[Math.floor(Math.random() * priorities.length)],
    }));

    setTableData(data);
  }, []);

  const startWorker = useCallback(() => {
    if (workerRef.current && !isWorkerActive) {
      workerRef.current.postMessage({ type: 'start' });
      setIsWorkerActive(true);
      setIsPaused(false);
    }
  }, [isWorkerActive]);

  const stopWorker = useCallback(() => {
    if (workerRef.current && isWorkerActive) {
      workerRef.current.postMessage({ type: 'stop' });
      setIsWorkerActive(false);
      setIsPaused(false);
      setDataPoints([]);
    }
  }, [isWorkerActive]);

  const pauseWorker = useCallback(() => {
    if (workerRef.current && isWorkerActive && !isPaused) {
      workerRef.current.postMessage({ type: 'pause' });
      setIsPaused(true);
    }
  }, [isWorkerActive, isPaused]);

  const resumeWorker = useCallback(() => {
    if (workerRef.current && isWorkerActive && isPaused) {
      workerRef.current.postMessage({ type: 'resume' });
      setIsPaused(false);
    }
  }, [isWorkerActive, isPaused]);

  const toggleMetric = useCallback((metric: string) => {
    setSelectedMetrics((prev) =>
      prev.includes(metric)
        ? prev.filter((m) => m !== metric)
        : [...prev, metric]
    );
  }, []);

  const value: DataContextType = {
    dataPoints,
    kpiData,
    tableData,
    isWorkerActive,
    isPaused,
    startWorker,
    stopWorker,
    pauseWorker,
    resumeWorker,
    selectedMetrics,
    toggleMetric,
    searchQuery,
    setSearchQuery,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}

