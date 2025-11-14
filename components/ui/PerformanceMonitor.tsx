'use client';

import React, { useEffect, useState } from 'react';
import { performanceMonitor } from '@/lib/performanceUtils';
import { useData } from '@/components/providers/DataProvider';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, MemoryStick, Database, Play, Pause, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function PerformanceMonitor() {
  const [fps, setFps] = useState(0);
  const [memoryMB, setMemoryMB] = useState(0);
  const { dataPoints, isWorkerActive, isPaused, startWorker, stopWorker, pauseWorker, resumeWorker } = useData();

  useEffect(() => {
    const interval = setInterval(() => {
      const currentFps = performanceMonitor.getFPS();
      const currentMemory = performanceMonitor.getMemoryUsage();
      setFps(currentFps);
      setMemoryMB(currentMemory);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleToggle = () => {
    if (!isWorkerActive) {
      startWorker();
    } else if (isPaused) {
      resumeWorker();
    } else {
      pauseWorker();
    }
  };

  const handleStop = () => {
    stopWorker();
  };

  return (
    <Card className="border-none shadow-glass backdrop-blur-sm bg-card/80">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center justify-between">
          <span>Performance Monitor</span>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleToggle}
              disabled={!isWorkerActive && !isPaused}
            >
              {!isWorkerActive ? (
                <>
                  <Play className="h-4 w-4 mr-1" />
                  Start
                </>
              ) : isPaused ? (
                <>
                  <Play className="h-4 w-4 mr-1" />
                  Resume
                </>
              ) : (
                <>
                  <Pause className="h-4 w-4 mr-1" />
                  Pause
                </>
              )}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleStop}
              disabled={!isWorkerActive}
            >
              <Square className="h-4 w-4 mr-1" />
              Stop
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Activity className="h-5 w-5 text-primary" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">FPS</div>
              <div className="text-2xl font-bold">{fps}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/10">
              <MemoryStick className="h-5 w-5 text-accent" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Memory</div>
              <div className="text-2xl font-bold">{memoryMB} MB</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-success/10">
              <Database className="h-5 w-5 text-success" />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Data Points</div>
              <div className="text-2xl font-bold">{dataPoints.length.toLocaleString()}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isWorkerActive && !isPaused ? 'bg-success/10' : 'bg-muted/10'}`}>
              <Activity className={`h-5 w-5 ${isWorkerActive && !isPaused ? 'text-success' : 'text-muted-foreground'}`} />
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Worker Status</div>
              <div className="text-2xl font-bold">
                {!isWorkerActive ? 'Stopped' : isPaused ? 'Paused' : 'Active'}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

