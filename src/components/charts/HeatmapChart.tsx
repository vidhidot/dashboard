import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChartDataPoint } from '@/store/dashboardStore';
import { motion } from 'framer-motion';
import { fadeIn } from '@/utils/animations';
import { cn } from '@/lib/utils';

interface HeatmapChartProps {
  data: ChartDataPoint[];
}

export const HeatmapChart: React.FC<HeatmapChartProps> = React.memo(({ data }) => {
  const { days, hours, heatmapGrid } = useMemo(() => {
    const days = Array.from(new Set(data.map((d) => d.day as string)));
    const hours = Array.from(new Set(data.map((d) => d.hour as string))).sort((a, b) => Number(a) - Number(b));
    
    const heatmapGrid = days.map((day) => {
      return hours.map((hour) => {
        const point = data.find((d) => d.day === day && d.hour === hour);
        return Number(point?.value) || 0;
      });
    });
    
    return { days, hours, heatmapGrid };
  }, [data]);
  
  const maxValue = Math.max(...data.map((d) => Number(d.value) || 0));
  
  const getColor = (value: number) => {
    const intensity = value / maxValue;
    if (intensity > 0.75) return 'bg-primary';
    if (intensity > 0.5) return 'bg-accent';
    if (intensity > 0.25) return 'bg-success';
    return 'bg-muted';
  };
  
  const getOpacity = (value: number) => {
    const intensity = value / maxValue;
    return Math.max(0.1, intensity);
  };
  
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.4 }}>
      <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Activity Heatmap</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[600px]">
              {/* Hour labels */}
              <div className="flex mb-2">
                <div className="w-12" />
                {hours.filter((_, i) => i % 3 === 0).map((hour) => (
                  <div key={hour} className="flex-1 text-xs text-muted-foreground text-center">
                    {hour}h
                  </div>
                ))}
              </div>
              
              {/* Heatmap grid */}
              {days.map((day, dayIndex) => (
                <div key={day} className="flex items-center mb-1">
                  <div className="w-12 text-xs text-muted-foreground">{day}</div>
                  <div className="flex-1 flex gap-1">
                    {heatmapGrid[dayIndex].map((value, hourIndex) => (
                      <div
                        key={`${day}-${hourIndex}`}
                        className={cn(
                          'flex-1 h-8 rounded transition-all hover:scale-110 cursor-pointer',
                          getColor(value)
                        )}
                        style={{ opacity: getOpacity(value) }}
                        title={`${day} ${hours[hourIndex]}:00 - ${value}`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

HeatmapChart.displayName = 'HeatmapChart';
