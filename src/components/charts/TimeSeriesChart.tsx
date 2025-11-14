import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '@/store/dashboardStore';
import { formatDate, formatNumber } from '@/utils/formatters';
import { motion } from 'framer-motion';
import { fadeIn } from '@/utils/animations';

interface TimeSeriesChartProps {
  data: ChartDataPoint[];
  selectedMetrics: string[];
}

const metricColors: Record<string, string> = {
  revenue: 'hsl(var(--primary))',
  users: 'hsl(var(--accent))',
  sessions: 'hsl(var(--success))',
  conversion: 'hsl(var(--warning))',
};

export const TimeSeriesChart: React.FC<TimeSeriesChartProps> = React.memo(({ data, selectedMetrics }) => {
  const chartData = useMemo(() => {
    return data.map((point) => ({
      ...point,
      time: formatDate(point.timestamp),
    }));
  }, [data]);
  
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible">
      <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Performance Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                tickFormatter={formatNumber}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                  backdropFilter: 'blur(8px)',
                }}
                formatter={(value: any) => formatNumber(value)}
              />
              <Legend />
              {selectedMetrics.map((metric) => (
                <Line
                  key={metric}
                  type="monotone"
                  dataKey={metric}
                  stroke={metricColors[metric]}
                  strokeWidth={2}
                  dot={false}
                  animationDuration={1000}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
});

TimeSeriesChart.displayName = 'TimeSeriesChart';
