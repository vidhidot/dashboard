import { create } from 'zustand';

export interface KPIData {
  id: string;
  title: string;
  value: number;
  unit: string;
  change: number;
  status: 'good' | 'warning' | 'critical';
  icon: string;
}

export interface ChartDataPoint {
  timestamp: string;
  [key: string]: string | number;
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

export interface DashboardState {
  // Data
  kpiData: KPIData[];
  timeSeriesData: ChartDataPoint[];
  areaChartData: ChartDataPoint[];
  barChartData: ChartDataPoint[];
  pieChartData: { name: string; value: number; fill: string }[];
  heatmapData: ChartDataPoint[];
  tableData: TableRow[];
  
  // UI State
  darkMode: boolean;
  selectedMetrics: string[];
  dateRange: '1d' | '7d' | '30d' | 'custom';
  isRealTime: boolean;
  searchQuery: string;
  selectedRow: TableRow | null;
  isModalOpen: boolean;
  
  // Actions
  setKpiData: (data: KPIData[]) => void;
  setTimeSeriesData: (data: ChartDataPoint[]) => void;
  setAreaChartData: (data: ChartDataPoint[]) => void;
  setBarChartData: (data: ChartDataPoint[]) => void;
  setPieChartData: (data: { name: string; value: number; fill: string }[]) => void;
  setHeatmapData: (data: ChartDataPoint[]) => void;
  setTableData: (data: TableRow[]) => void;
  
  toggleDarkMode: () => void;
  toggleMetric: (metric: string) => void;
  setDateRange: (range: '1d' | '7d' | '30d' | 'custom') => void;
  setIsRealTime: (value: boolean) => void;
  setSearchQuery: (query: string) => void;
  setSelectedRow: (row: TableRow | null) => void;
  setIsModalOpen: (value: boolean) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  // Initial Data
  kpiData: [],
  timeSeriesData: [],
  areaChartData: [],
  barChartData: [],
  pieChartData: [],
  heatmapData: [],
  tableData: [],
  
  // Initial UI State
  darkMode: false,
  selectedMetrics: ['revenue', 'users', 'sessions'],
  dateRange: '7d',
  isRealTime: false,
  searchQuery: '',
  selectedRow: null,
  isModalOpen: false,
  
  // Action Implementations
  setKpiData: (data) => set({ kpiData: data }),
  setTimeSeriesData: (data) => set({ timeSeriesData: data }),
  setAreaChartData: (data) => set({ areaChartData: data }),
  setBarChartData: (data) => set({ barChartData: data }),
  setPieChartData: (data) => set({ pieChartData: data }),
  setHeatmapData: (data) => set({ heatmapData: data }),
  setTableData: (data) => set({ tableData: data }),
  
  toggleDarkMode: () => set((state) => ({ darkMode: !state.darkMode })),
  toggleMetric: (metric) =>
    set((state) => ({
      selectedMetrics: state.selectedMetrics.includes(metric)
        ? state.selectedMetrics.filter((m) => m !== metric)
        : [...state.selectedMetrics, metric],
    })),
  setDateRange: (range) => set({ dateRange: range }),
  setIsRealTime: (value) => set({ isRealTime: value }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedRow: (row) => set({ selectedRow: row }),
  setIsModalOpen: (value) => set({ isModalOpen: value }),
}));
