'use client';

import React, { useState } from 'react';
import { useData } from '@/components/providers/DataProvider';
import { LineChart } from '@/components/charts/LineChart';
import { BarChart } from '@/components/charts/BarChart';
import { ScatterPlot } from '@/components/charts/ScatterPlot';
import { Heatmap } from '@/components/charts/Heatmap';
import { PerformanceMonitor } from '@/components/ui/PerformanceMonitor';
import { DataTable } from '@/components/ui/DataTable';
import { KPICard } from '@/components/ui/KPICard';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Activity, Search } from 'lucide-react';
import { generateMultiMetricData } from '@/lib/dataGenerator';

export function LivePanel() {
  const {
    dataPoints,
    kpiData,
    tableData,
    searchQuery,
    setSearchQuery,
    selectedMetrics,
    isWorkerActive,
  } = useData();

  const [selectedRow, setSelectedRow] = useState<any>(null);

  // Convert dataPoints to chart format
  const lineChartData = dataPoints.map((d) => ({
    timestamp: d.timestamp,
    value: d.value,
  }));

  // Generate sample data for other charts
  const timeSeriesData = generateMultiMetricData(100, selectedMetrics);
  const barChartData = Array.from({ length: 7 }, (_, i) => ({
    timestamp: Date.now() - (6 - i) * 86400000,
    value: Math.floor(Math.random() * 5000) + 2000,
  }));

  // Generate heatmap data
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const heatmapData = hours.flatMap((hour) =>
    days.map((day) => ({
      timestamp: `${day} ${hour}:00`,
      hour: hour.toString(),
      day,
      value: Math.floor(Math.random() * 100),
    }))
  );

  const handleRowClick = (row: any) => {
    setSelectedRow(row);
  };

  return (
    <div className="flex min-h-screen bg-gradient-bg">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border/30 bg-card/30 backdrop-blur-xl">
        <div className="p-6">
          <h2 className="text-xl font-bold mb-6">Dashboard</h2>
          <nav className="space-y-2">
            <button className="w-full text-left px-4 py-2 rounded-lg bg-primary text-primary-foreground">
              Dashboard
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted/50">
              Analytics
            </button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted/50">
              Reports
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border/30 bg-card/30 backdrop-blur-xl sticky top-0 z-30">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h1 className="text-2xl font-bold">Real-Time Dashboard</h1>
                {isWorkerActive && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm">
                    <Activity className="h-4 w-4 animate-pulse" />
                    Live
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-3">
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>
        
        {/* Main Content Area */}
        <main className="flex-1 px-8 py-8 space-y-8 overflow-auto">
          {/* Performance Monitor */}
          <PerformanceMonitor />

          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpiData.map((kpi, index) => (
              <KPICard key={kpi.id} data={kpi} index={index} />
            ))}
          </div>

          {/* Charts Grid 2x2 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Real-Time Line Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <LineChart data={lineChartData} showArea />
              </CardContent>
            </Card>

            <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Bar Chart</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart data={barChartData} />
              </CardContent>
            </Card>

            <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Scatter Plot</CardTitle>
              </CardHeader>
              <CardContent>
                <ScatterPlot data={lineChartData} />
              </CardContent>
            </Card>

            <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">Heatmap</CardTitle>
              </CardHeader>
              <CardContent>
                <Heatmap data={heatmapData} />
              </CardContent>
            </Card>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search table data..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Data Table */}
          <DataTable data={tableData} searchQuery={searchQuery} onRowClick={handleRowClick} />
        </main>
      </div>
    </div>
  );
}

