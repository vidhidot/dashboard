import { KPIData, ChartDataPoint, TableRow } from '@/store/dashboardStore';

// Generate mock time series data
const generateTimeSeriesData = (days: number, metrics: string[]): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  const now = Date.now();
  
  for (let i = days * 24; i >= 0; i--) {
    const timestamp = new Date(now - i * 3600000).toISOString();
    const dataPoint: ChartDataPoint = { timestamp };
    
    metrics.forEach((metric) => {
      dataPoint[metric] = Math.floor(Math.random() * 1000) + 500;
    });
    
    data.push(dataPoint);
  }
  
  return data;
};

// Generate mock KPI data
export const fetchKPIData = (): Promise<KPIData[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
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
    }, 300);
  });
};

// Generate mock chart data
export const fetchTimeSeriesData = (): Promise<ChartDataPoint[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateTimeSeriesData(7, ['revenue', 'users', 'sessions']));
    }, 300);
  });
};

export const fetchAreaChartData = (): Promise<ChartDataPoint[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(generateTimeSeriesData(30, ['value']));
    }, 300);
  });
};

export const fetchBarChartData = (): Promise<ChartDataPoint[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const categories = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      resolve(
        categories.map((day) => ({
          timestamp: day,
          sales: Math.floor(Math.random() * 5000) + 2000,
          orders: Math.floor(Math.random() * 200) + 100,
        }))
      );
    }, 300);
  });
};

export const fetchPieChartData = (): Promise<{ name: string; value: number; fill: string }[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([
        { name: 'Direct', value: 35, fill: 'hsl(var(--primary))' },
        { name: 'Organic', value: 28, fill: 'hsl(var(--accent))' },
        { name: 'Referral', value: 22, fill: 'hsl(var(--success))' },
        { name: 'Social', value: 15, fill: 'hsl(var(--warning))' },
      ]);
    }, 300);
  });
};

export const fetchHeatmapData = (): Promise<ChartDataPoint[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const hours = Array.from({ length: 24 }, (_, i) => i);
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      
      const data = hours.flatMap((hour) =>
        days.map((day) => ({
          timestamp: `${day} ${hour}:00`,
          hour: hour.toString(),
          day,
          value: Math.floor(Math.random() * 100),
        }))
      );
      
      resolve(data);
    }, 300);
  });
};

// Generate mock table data (large dataset)
export const fetchTableData = (count: number = 10000): Promise<TableRow[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const statuses = ['Active', 'Pending', 'Completed', 'Failed'];
      const categories = ['Sales', 'Marketing', 'Support', 'Development', 'Operations'];
      const priorities = ['High', 'Medium', 'Low'];
      
      const data: TableRow[] = Array.from({ length: count }, (_, i) => ({
        id: `row-${i}`,
        name: `Item ${i + 1}`,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        value: Math.floor(Math.random() * 10000) + 100,
        change: (Math.random() - 0.5) * 20,
        timestamp: new Date(Date.now() - Math.random() * 30 * 24 * 3600000).toISOString(),
        category: categories[Math.floor(Math.random() * categories.length)],
        priority: priorities[Math.floor(Math.random() * priorities.length)],
      }));
      
      resolve(data);
    }, 500);
  });
};
