'use client';

import { AppState } from '@/lib/types';
import { motion } from 'framer-motion';
import { Clock, BookOpen, Briefcase, CheckCircle2, TrendingUp } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

function CircularProgress({ value, label, icon: Icon, color }: { value: number; label: string; icon: any; color: string }) {
  const circumference = 2 * Math.PI * 36;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-24 w-24">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="36" fill="none" stroke="currentColor" strokeWidth="6" className="text-muted/30" />
          <motion.circle
            cx="40"
            cy="40"
            r="36"
            fill="none"
            stroke={color}
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="h-5 w-5" style={{ color }} />
        </div>
      </div>
      <div className="text-center">
        <div className="text-lg font-bold">{Math.round(value)}%</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  );
}

export function TodayProgress({ state }: { state: AppState }) {
  const completedTasks = state.timetable.filter((t) => t.completed).length;
  const totalTasks = state.timetable.length;
  const completionPercent = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const dsaHours = state.dsaTopics.reduce((acc, t) => acc + t.solvedQuestions * 0.1, 0);
  const placementHours = state.placementSubjects.reduce((acc, s) => acc + s.hoursStudied, 0);
  const totalStudyHours = dsaHours + placementHours + state.pomodoro.focusTime / 60;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <TrendingUp className="h-4 w-4 text-blue-500" />
            Today&apos;s Progress
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <CircularProgress value={Math.min(totalStudyHours / 10 * 100, 100)} label="Study Hours" icon={Clock} color="#3b82f6" />
            <CircularProgress value={completionPercent} label="Tasks Done" icon={CheckCircle2} color="#22c55e" />
          </div>
          <div className="space-y-3">
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground"><BookOpen className="h-3.5 w-3.5" /> DSA Hours</span>
                <span className="font-medium">{dsaHours.toFixed(1)}h</span>
              </div>
              <Progress value={Math.min(dsaHours / 4 * 100, 100)} className="h-2" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Briefcase className="h-3.5 w-3.5" /> Placement Hours</span>
                <span className="font-medium">{placementHours.toFixed(1)}h</span>
              </div>
              <Progress value={Math.min(placementHours / 3 * 100, 100)} className="h-2" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-1.5 text-muted-foreground"><CheckCircle2 className="h-3.5 w-3.5" /> Tasks Completed</span>
                <span className="font-medium">{completedTasks}/{totalTasks}</span>
              </div>
              <Progress value={completionPercent} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
