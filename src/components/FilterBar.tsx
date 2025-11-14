import React from 'react';
import { Search, Calendar, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useDashboardStore } from '@/store/dashboardStore';

export const FilterBar: React.FC = () => {
  const {
    selectedMetrics,
    dateRange,
    isRealTime,
    searchQuery,
    toggleMetric,
    setDateRange,
    setIsRealTime,
    setSearchQuery,
  } = useDashboardStore();
  
  const metrics = [
    { id: 'revenue', label: 'Revenue' },
    { id: 'users', label: 'Users' },
    { id: 'sessions', label: 'Sessions' },
    { id: 'conversion', label: 'Conversion' },
  ];
  
  return (
    <div className="space-y-4">
      {/* Top row: Search and date range */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search data..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card/50 backdrop-blur-sm border-border/50"
          />
        </div>
        
        {/* Date Range */}
        <Select value={dateRange} onValueChange={(value: any) => setDateRange(value)}>
          <SelectTrigger className="w-full md:w-[180px] bg-card/50 backdrop-blur-sm border-border/50">
            <Calendar className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Select range" />
          </SelectTrigger>
          <SelectContent className="bg-card backdrop-blur-xl border-border">
            <SelectItem value="1d">Today</SelectItem>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="custom">Custom Range</SelectItem>
          </SelectContent>
        </Select>
        
        {/* Real-time toggle */}
        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50">
          <Switch
            id="realtime"
            checked={isRealTime}
            onCheckedChange={setIsRealTime}
          />
          <Label htmlFor="realtime" className="text-sm cursor-pointer whitespace-nowrap">
            Real-time
          </Label>
        </div>
      </div>
      
      {/* Bottom row: Metric filters */}
      <div className="flex flex-wrap gap-2 items-center">
        <Filter className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm text-muted-foreground">Metrics:</span>
        {metrics.map((metric) => (
          <Badge
            key={metric.id}
            variant={selectedMetrics.includes(metric.id) ? 'default' : 'outline'}
            className="cursor-pointer transition-all hover:scale-105"
            onClick={() => toggleMetric(metric.id)}
          >
            {metric.label}
          </Badge>
        ))}
      </div>
    </div>
  );
};
