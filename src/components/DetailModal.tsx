import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, TrendingUp, TrendingDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TableRow } from '@/store/dashboardStore';
import { formatNumber, formatDate } from '@/utils/formatters';
import { slideInRight } from '@/utils/animations';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { cn } from '@/lib/utils';

interface DetailModalProps {
  row: TableRow | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ row, isOpen, onClose }) => {
  if (!row) return null;
  
  // Generate mini trend data
  const trendData = Array.from({ length: 10 }, (_, i) => ({
    index: i,
    value: row.value + (Math.random() - 0.5) * row.value * 0.2,
  }));
  
  const isPositive = row.change >= 0;
  
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          
          {/* Modal Panel */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-card border-l border-border shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{row.name}</h2>
                  <div className="flex items-center gap-2">
                    <Badge
                      className={cn(
                        'text-xs',
                        row.status === 'Active' && 'bg-success/10 text-success',
                        row.status === 'Pending' && 'bg-warning/10 text-warning',
                        row.status === 'Completed' && 'bg-primary/10 text-primary',
                        row.status === 'Failed' && 'bg-critical/10 text-critical'
                      )}
                    >
                      {row.status}
                    </Badge>
                    <Badge
                      className={cn(
                        'text-xs',
                        row.priority === 'High' && 'bg-critical/10 text-critical',
                        row.priority === 'Medium' && 'bg-warning/10 text-warning',
                        row.priority === 'Low' && 'bg-success/10 text-success'
                      )}
                    >
                      {row.priority} Priority
                    </Badge>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={onClose}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground mb-1">Current Value</p>
                  <p className="text-2xl font-bold">${formatNumber(row.value)}</p>
                </div>
                <div className="p-4 rounded-lg bg-muted/30">
                  <p className="text-sm text-muted-foreground mb-1">Change</p>
                  <div className="flex items-center gap-2">
                    {isPositive ? (
                      <TrendingUp className="h-5 w-5 text-success" />
                    ) : (
                      <TrendingDown className="h-5 w-5 text-critical" />
                    )}
                    <p
                      className={cn(
                        'text-2xl font-bold',
                        isPositive ? 'text-success' : 'text-critical'
                      )}
                    >
                      {isPositive ? '+' : ''}
                      {row.change.toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Trend Chart */}
              <div className="p-4 rounded-lg bg-muted/30">
                <h3 className="text-sm font-semibold mb-4">Recent Trend</h3>
                <ResponsiveContainer width="100%" height={150}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                    <XAxis dataKey="index" hide />
                    <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '0.5rem',
                      }}
                      formatter={(value: any) => ['$' + formatNumber(value), 'Value']}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              {/* Metadata */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold">Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">ID</span>
                    <span className="text-sm font-mono">{row.id}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Category</span>
                    <span className="text-sm font-medium">{row.category}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Last Updated</span>
                    <span className="text-sm">{formatDate(row.timestamp)}</span>
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-2 pt-4">
                <Button className="flex-1">View Full Report</Button>
                <Button variant="outline" className="flex-1">Export Data</Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
