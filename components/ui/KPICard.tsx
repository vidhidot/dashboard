'use client';

import React, { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Users, Activity } from 'lucide-react';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { KPIData } from '@/components/providers/DataProvider';
import { cn } from '@/lib/utils';

interface KPICardProps {
  data: KPIData;
  index: number;
}

const iconMap: Record<string, React.ElementType> = {
  DollarSign,
  Users,
  Activity,
  TrendingUp,
};

function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

function formatPercentage(value: number, decimals: number = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export const KPICard: React.FC<KPICardProps> = React.memo(({ data, index }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const Icon = iconMap[data.icon] || Activity;
  
  // Animated count-up effect
  useEffect(() => {
    const duration = 1000;
    const steps = 60;
    const increment = data.value / steps;
    let current = 0;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= data.value) {
        setDisplayValue(data.value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);
    
    return () => clearInterval(timer);
  }, [data.value]);
  
  const formattedValue =
    data.unit === '$'
      ? formatCurrency(displayValue)
      : data.unit === '%'
      ? formatPercentage(displayValue, 1)
      : formatNumber(displayValue);

  const gradients = [
    'bg-gradient-card-1',
    'bg-gradient-card-2',
    'bg-gradient-card-3',
    'bg-gradient-primary',
  ];

  const gradient = gradients[index % gradients.length];

  return (
    <div className="relative group">
      <Card className={cn(
        "overflow-hidden border-0 shadow-soft hover:shadow-glow transition-all duration-300 h-full",
        gradient
      )}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="p-3 rounded-2xl bg-white/20 backdrop-blur-sm">
              {Icon && <Icon className="h-6 w-6 text-white" />}
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <p className="text-sm text-white/80 mb-1">{data.title}</p>
            <span className="text-4xl font-bold text-white">
              {formattedValue}
            </span>
          </div>
          <div className="flex items-center gap-1 pt-2">
            {data.change > 0 ? (
              <TrendingUp className="h-4 w-4 text-white/80" />
            ) : (
              <TrendingDown className="h-4 w-4 text-white/80" />
            )}
            <span className="text-sm font-medium text-white/90">
              {Math.abs(data.change)}%
            </span>
            <span className="text-xs text-white/70 ml-1">
              vs last month
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
});

KPICard.displayName = 'KPICard';

