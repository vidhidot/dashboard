import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { fadeIn } from '@/utils/animations';

interface PieChartComponentProps {
  data: { name: string; value: number; fill: string }[];
}

export const PieChartComponent: React.FC<PieChartComponentProps> = React.memo(({ data }) => {
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.3 }}>
      <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Traffic Sources</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                animationDuration={1000}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '0.5rem',
                  backdropFilter: 'blur(8px)',
                }}
                formatter={(value: any) => `${value}%`}
              />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </motion.div>
  );
});

PieChartComponent.displayName = 'PieChartComponent';
