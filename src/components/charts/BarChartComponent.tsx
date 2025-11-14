import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ChartDataPoint } from '@/store/dashboardStore';
import { formatNumber } from '@/utils/formatters';
import { motion } from 'framer-motion';
import { fadeIn } from '@/utils/animations';

interface BarChartComponentProps {
  data: ChartDataPoint[];
}

export const BarChartComponent: React.FC<BarChartComponentProps> = React.memo(({ data }) => {
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
      <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Weekly Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="timestamp"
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
              <Bar
                dataKey="sales"
                fill="hsl(var(--primary))"
                radius={[8, 8, 0, 0]}
                animationDuration={1000}
              />
              <Bar
                dataKey="orders"
                fill="hsl(var(--accent))"
                radius={[8, 8, 0, 0]}
                animationDuration={1000}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
});

BarChartComponent.displayName = 'BarChartComponent';
