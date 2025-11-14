import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useDashboardStore } from '@/store/dashboardStore';
import { useFetch } from '@/hooks/useFetch';
import {
  fetchKPIData,
  fetchTimeSeriesData,
  fetchAreaChartData,
  fetchBarChartData,
  fetchPieChartData,
  fetchHeatmapData,
  fetchTableData,
} from '@/mock/api';
import { KPICard } from '@/components/KPICard';
import { ThemeToggle } from '@/components/ThemeToggle';
import { FilterBar } from '@/components/FilterBar';
import { TimeSeriesChart } from '@/components/charts/TimeSeriesChart';
import { AreaChartComponent } from '@/components/charts/AreaChartComponent';
import { BarChartComponent } from '@/components/charts/BarChartComponent';
import { PieChartComponent } from '@/components/charts/PieChartComponent';
import { HeatmapChart } from '@/components/charts/HeatmapChart';
import { DataTable } from '@/components/DataTable';
import { DetailModal } from '@/components/DetailModal';
import { staggerContainer } from '@/utils/animations';
import { BarChart3, Activity } from 'lucide-react';
import { Sidebar } from '@/components/Sidebar';

const Dashboard: React.FC = () => {
  const {
    kpiData,
    timeSeriesData,
    areaChartData,
    barChartData,
    pieChartData,
    heatmapData,
    tableData,
    selectedMetrics,
    searchQuery,
    isRealTime,
    selectedRow,
    isModalOpen,
    setKpiData,
    setTimeSeriesData,
    setAreaChartData,
    setBarChartData,
    setPieChartData,
    setHeatmapData,
    setTableData,
    setSelectedRow,
    setIsModalOpen,
  } = useDashboardStore();
  
  // Fetch data with polling support for real-time updates
  const { data: kpiResponse } = useFetch({
    fetchFn: fetchKPIData,
    interval: isRealTime ? 5000 : undefined,
  });
  
  const { data: timeSeriesResponse } = useFetch({
    fetchFn: fetchTimeSeriesData,
    interval: isRealTime ? 5000 : undefined,
  });
  
  const { data: areaResponse } = useFetch({ fetchFn: fetchAreaChartData });
  const { data: barResponse } = useFetch({ fetchFn: fetchBarChartData });
  const { data: pieResponse } = useFetch({ fetchFn: fetchPieChartData });
  const { data: heatmapResponse } = useFetch({ fetchFn: fetchHeatmapData });
  const { data: tableResponse } = useFetch({ fetchFn: () => fetchTableData(10000) });
  
  // Update store when data is fetched
  useEffect(() => {
    if (kpiResponse) setKpiData(kpiResponse);
  }, [kpiResponse, setKpiData]);
  
  useEffect(() => {
    if (timeSeriesResponse) setTimeSeriesData(timeSeriesResponse);
  }, [timeSeriesResponse, setTimeSeriesData]);
  
  useEffect(() => {
    if (areaResponse) setAreaChartData(areaResponse);
  }, [areaResponse, setAreaChartData]);
  
  useEffect(() => {
    if (barResponse) setBarChartData(barResponse);
  }, [barResponse, setBarChartData]);
  
  useEffect(() => {
    if (pieResponse) setPieChartData(pieResponse);
  }, [pieResponse, setPieChartData]);
  
  useEffect(() => {
    if (heatmapResponse) setHeatmapData(heatmapResponse);
  }, [heatmapResponse, setHeatmapData]);
  
  useEffect(() => {
    if (tableResponse) setTableData(tableResponse);
  }, [tableResponse, setTableData]);
  
  const handleRowClick = (row: any) => {
    setSelectedRow(row);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setTimeout(() => setSelectedRow(null), 300);
  };
  
  return (
    <div className="flex min-h-screen bg-gradient-bg">
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border/30 bg-card/30 backdrop-blur-xl sticky top-0 z-30">
          <div className="px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <button className="px-6 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-soft">
                  Dashboard
                </button>
                <button className="px-6 py-2 rounded-full bg-muted/50 text-muted-foreground text-sm font-medium hover:bg-muted transition-colors">
                  Transactions
                </button>
                <button className="px-6 py-2 rounded-full bg-muted/50 text-muted-foreground text-sm font-medium hover:bg-muted transition-colors">
                  Customers
                </button>
                <button className="px-6 py-2 rounded-full bg-muted/50 text-muted-foreground text-sm font-medium hover:bg-muted transition-colors">
                  Invoice
                </button>
              </div>
              
              <div className="flex items-center gap-3">
                {isRealTime && (
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-success/10 text-success text-sm">
                    <Activity className="h-4 w-4 animate-pulse" />
                    Live
                  </div>
                )}
                <ThemeToggle />
                <button className="px-6 py-2 rounded-full bg-card text-foreground text-sm font-medium border border-border/50 hover:bg-muted/50 transition-colors flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Add invoice
                </button>
              </div>
            </div>
          </div>
        </header>
        
        {/* Main Content Area */}
        <main className="flex-1 px-8 py-8 space-y-8 overflow-auto">
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
          </div>

          {/* Filters */}
          <FilterBar />
          
          {/* KPI Cards */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {kpiData.slice(0, 3).map((kpi, index) => (
              <KPICard key={kpi.id} data={kpi} index={index} />
            ))}
          </motion.div>
          
          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-card/80 backdrop-blur-xl rounded-3xl p-6 border border-border/30 shadow-soft">
              <h3 className="text-sm text-muted-foreground mb-4">Last weeks balance</h3>
              <BarChartComponent data={barChartData} />
            </div>
            
            <div className="bg-card/80 backdrop-blur-xl rounded-3xl p-6 border border-border/30 shadow-soft">
              <h3 className="text-sm text-muted-foreground mb-4">Recent transactions</h3>
              <TimeSeriesChart data={timeSeriesData} selectedMetrics={selectedMetrics} />
            </div>
          </div>
          
          {/* Additional Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AreaChartComponent data={areaChartData} />
            </div>
            <div>
              <PieChartComponent data={pieChartData} />
            </div>
          </div>
          
          {/* Heatmap */}
          <HeatmapChart data={heatmapData} />
          
          {/* Data Table */}
          <DataTable data={tableData} searchQuery={searchQuery} onRowClick={handleRowClick} />
        </main>
      </div>
      
      {/* Detail Modal */}
      <DetailModal row={selectedRow} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  );
};

export default Dashboard;
