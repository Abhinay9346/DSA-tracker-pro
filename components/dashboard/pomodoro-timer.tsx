'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { PomodoroSession } from '@/lib/types';
import { motion } from 'framer-motion';
import { Timer, Play, Pause, RotateCcw, Settings2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const MODES = {
  '25/5': { work: 25 * 60, break: 5 * 60 },
  '50/10': { work: 50 * 60, break: 10 * 60 },
  'custom': { work: 25 * 60, break: 5 * 60 },
};

export function PomodoroTimer({ pomodoro, onUpdate, addXP }: { pomodoro: PomodoroSession; onUpdate: (p: Partial<PomodoroSession>) => void; addXP: (n: number) => void }) {
  const [mode, setMode] = useState<'25/5' | '50/10' | 'custom'>(pomodoro.mode);
  const [customWork, setCustomWork] = useState(25);
  const [customBreak, setCustomBreak] = useState(5);
  const [timeLeft, setTimeLeft] = useState(MODES[pomodoro.mode].work);
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const getDuration = useCallback(() => {
    if (mode === 'custom') return isBreak ? customBreak * 60 : customWork * 60;
    return isBreak ? MODES[mode].break : MODES[mode].work;
  }, [mode, isBreak, customWork, customBreak]);

  useEffect(() => {
    if (!isRunning) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          const newIsBreak = !isBreak;
          setIsBreak(newIsBreak);
          const duration = mode === 'custom'
            ? (newIsBreak ? customBreak * 60 : customWork * 60)
            : (newIsBreak ? MODES[mode].break : MODES[mode].work);
          if (!newIsBreak) {
            onUpdate({ sessionsCompleted: pomodoro.sessionsCompleted + 1, focusTime: pomodoro.focusTime + (mode === 'custom' ? customWork : mode === '25/5' ? 25 : 50) });
            addXP(10);
          }
          return duration;
        }
        return prev - 1;
      });
    }, 1000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isRunning, isBreak, mode, customWork, customBreak, pomodoro, onUpdate, addXP]);

  const toggle = () => setIsRunning((r) => !r);

  const reset = () => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(getDuration());
  };

  const changeMode = (m: '25/5' | '50/10' | 'custom') => {
    setMode(m);
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(m === 'custom' ? customWork * 60 : MODES[m].work);
    onUpdate({ mode: m });
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const progress = getDuration() > 0 ? ((getDuration() - timeLeft) / getDuration()) * 100 : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Timer className="h-4 w-4 text-rose-500" />
            Pomodoro
          </CardTitle>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setShowSettings(!showSettings)}>
            <Settings2 className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {showSettings ? (
            <div className="space-y-3">
              <div className="flex gap-2">
                {(['25/5', '50/10', 'custom'] as const).map((m) => (
                  <Button key={m} variant={mode === m ? 'default' : 'outline'} size="sm" className="flex-1" onClick={() => changeMode(m)}>
                    {m === 'custom' ? 'Custom' : m}
                  </Button>
                ))}
              </div>
              {mode === 'custom' && (
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Work (min)</div>
                    <input type="number" value={customWork} onChange={(e) => { const v = Number(e.target.value); setCustomWork(v); if (!isRunning && !isBreak) setTimeLeft(v * 60); }} className="w-full rounded-md border border-border bg-background px-2 py-1 text-sm" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-1">Break (min)</div>
                    <input type="number" value={customBreak} onChange={(e) => setCustomBreak(Number(e.target.value))} className="w-full rounded-md border border-border bg-background px-2 py-1 text-sm" />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <>
              <div className="flex flex-col items-center">
                <div className="relative h-36 w-36">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/20" />
                    <motion.circle
                      cx="50" cy="50" r="42"
                      fill="none"
                      stroke={isBreak ? '#10b981' : '#f43f5e'}
                      strokeWidth="6"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 42}
                      animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - progress / 100) }}
                      transition={{ duration: 0.5 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="text-2xl font-bold tabular-nums">{formatTime(timeLeft)}</div>
                    <div className="text-[10px] text-muted-foreground">{isBreak ? 'Break' : 'Focus'}</div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-full" onClick={toggle}>
                  {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full" onClick={reset}>
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center">
                <div className="rounded-xl bg-background/60 p-2">
                  <div className="text-lg font-bold">{pomodoro.sessionsCompleted}</div>
                  <div className="text-[10px] text-muted-foreground">Sessions</div>
                </div>
                <div className="rounded-xl bg-background/60 p-2">
                  <div className="text-lg font-bold">{pomodoro.focusTime}m</div>
                  <div className="text-[10px] text-muted-foreground">Focus Time</div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
