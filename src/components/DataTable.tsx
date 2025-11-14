import React, { useMemo, useRef, useState } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TableRow } from '@/store/dashboardStore';
import { formatNumber, formatRelativeTime } from '@/utils/formatters';
import { motion } from 'framer-motion';
import { fadeIn } from '@/utils/animations';
import { ArrowUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DataTableProps {
  data: TableRow[];
  searchQuery: string;
  onRowClick: (row: TableRow) => void;
}

type SortKey = keyof TableRow;
type SortOrder = 'asc' | 'desc';

export const DataTable: React.FC<DataTableProps> = React.memo(({ data, searchQuery, onRowClick }) => {
  const [sortKey, setSortKey] = useState<SortKey>('name');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  
  const parentRef = useRef<HTMLDivElement>(null);
  
  // Filter and sort data
  const sortedData = useMemo(() => {
    let filtered = data;
    
    if (searchQuery) {
      filtered = data.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
    
    return [...filtered].sort((a, b) => {
      const aValue = a[sortKey];
      const bValue = b[sortKey];
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      return sortOrder === 'asc'
        ? String(aValue).localeCompare(String(bValue))
        : String(bValue).localeCompare(String(aValue));
    });
  }, [data, searchQuery, sortKey, sortOrder]);
  
  // Virtual scrolling
  const rowVirtualizer = useVirtualizer({
    count: sortedData.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 50,
    overscan: 10,
  });
  
  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('asc');
    }
  };
  
  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      Active: 'bg-success/10 text-success',
      Pending: 'bg-warning/10 text-warning',
      Completed: 'bg-primary/10 text-primary',
      Failed: 'bg-critical/10 text-critical',
    };
    return colors[status] || 'bg-muted/10 text-muted-foreground';
  };
  
  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      High: 'bg-critical/10 text-critical',
      Medium: 'bg-warning/10 text-warning',
      Low: 'bg-success/10 text-success',
    };
    return colors[priority] || 'bg-muted/10 text-muted-foreground';
  };
  
  return (
    <motion.div variants={fadeIn} initial="hidden" animate="visible" transition={{ delay: 0.5 }}>
      <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">
            Data Table ({sortedData.length.toLocaleString()} rows)
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Table Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-muted/30 rounded-t-lg font-medium text-sm border-b border-border">
            <div className="flex-1 min-w-[150px] cursor-pointer flex items-center gap-1" onClick={() => handleSort('name')}>
              Name <ArrowUpDown className="h-3 w-3" />
            </div>
            <div className="w-24 cursor-pointer flex items-center gap-1" onClick={() => handleSort('status')}>
              Status <ArrowUpDown className="h-3 w-3" />
            </div>
            <div className="w-28 text-right cursor-pointer flex items-center justify-end gap-1" onClick={() => handleSort('value')}>
              Value <ArrowUpDown className="h-3 w-3" />
            </div>
            <div className="w-24 text-right cursor-pointer flex items-center justify-end gap-1" onClick={() => handleSort('change')}>
              Change <ArrowUpDown className="h-3 w-3" />
            </div>
            <div className="w-32 cursor-pointer flex items-center gap-1" onClick={() => handleSort('category')}>
              Category <ArrowUpDown className="h-3 w-3" />
            </div>
            <div className="w-24 cursor-pointer flex items-center gap-1" onClick={() => handleSort('priority')}>
              Priority <ArrowUpDown className="h-3 w-3" />
            </div>
            <div className="w-28 cursor-pointer flex items-center gap-1" onClick={() => handleSort('timestamp')}>
              Time <ArrowUpDown className="h-3 w-3" />
            </div>
          </div>
          
          {/* Virtual Table Body */}
          <div
            ref={parentRef}
            className="h-[500px] overflow-auto rounded-b-lg"
            style={{ contain: 'strict' }}
          >
            <div
              style={{
                height: `${rowVirtualizer.getTotalSize()}px`,
                width: '100%',
                position: 'relative',
              }}
            >
              {rowVirtualizer.getVirtualItems().map((virtualRow) => {
                const row = sortedData[virtualRow.index];
                const isPositive = row.change >= 0;
                
                return (
                  <div
                    key={virtualRow.key}
                    data-index={virtualRow.index}
                    ref={rowVirtualizer.measureElement}
                    className={cn(
                      'absolute top-0 left-0 w-full flex items-center gap-2 px-4 py-3 text-sm',
                      'border-b border-border/50 cursor-pointer transition-all',
                      'hover:bg-primary/5 hover:shadow-sm'
                    )}
                    style={{
                      transform: `translateY(${virtualRow.start}px)`,
                    }}
                    onClick={() => onRowClick(row)}
                  >
                    <div className="flex-1 min-w-[150px] truncate font-medium">{row.name}</div>
                    <div className="w-24">
                      <Badge className={cn('text-xs', getStatusColor(row.status))}>{row.status}</Badge>
                    </div>
                    <div className="w-28 text-right font-mono">${formatNumber(row.value)}</div>
                    <div
                      className={cn(
                        'w-24 text-right font-medium',
                        isPositive ? 'text-success' : 'text-critical'
                      )}
                    >
                      {isPositive ? '+' : ''}
                      {row.change.toFixed(1)}%
                    </div>
                    <div className="w-32 text-muted-foreground truncate">{row.category}</div>
                    <div className="w-24">
                      <Badge className={cn('text-xs', getPriorityColor(row.priority))}>{row.priority}</Badge>
                    </div>
                    <div className="w-28 text-muted-foreground text-xs">{formatRelativeTime(row.timestamp)}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
});

DataTable.displayName = 'DataTable';
