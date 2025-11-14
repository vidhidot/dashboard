import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '@/store/dashboardStore';
import { formatDate, formatNumber } from '@/utils/formatters';
import { motion } from 'framer-motion';
import { fadeIn } from '@/utils/animations';

interface AreaChartComponentProps {
  data: ChartDataPoint[];
}

export const AreaChartComponent: React.FC<AreaChartComponentProps> = React.memo(({ data }) => {
  const chartData = useMemo(() => {
    return data.map((point) => ({
      ...point,
      time: formatDate(point.timestamp),
    }));
  }, [data]);
  
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
      <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Cumulative Growth</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                </linearGradient>
              </defs>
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
              <Area
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--primary))"
                fillOpacity={1}
                fill="url(#colorValue)"
                animationDuration={1000}
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
});

AreaChartComponent.displayName = 'AreaChartComponent';
