'use client';

import { PlacementSubject } from '@/lib/types';
import { motion } from 'framer-motion';
import { Briefcase, Minus, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export function PlacementPrep({ subjects, onUpdate }: { subjects: PlacementSubject[]; onUpdate: (id: string, hours: number) => void }) {
  const totalHours = subjects.reduce((acc, s) => acc + s.totalHours, 0);
  const studiedHours = subjects.reduce((acc, s) => acc + s.hoursStudied, 0);
  const overallPercent = totalHours > 0 ? (studiedHours / totalHours) * 100 : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Briefcase className="h-4 w-4 text-emerald-500" />
            Placement Prep
            <span className="ml-auto text-xs font-normal text-muted-foreground">{studiedHours.toFixed(1)}/{totalHours}h</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="max-h-80 overflow-y-auto pr-1">
          <div className="mb-3">
            <div className="mb-1 flex items-center justify-between text-xs text-muted-foreground">
              <span>Overall Progress</span>
              <span>{Math.round(overallPercent)}%</span>
            </div>
            <Progress value={overallPercent} className="h-2.5" />
          </div>
          <div className="space-y-2.5">
            {subjects.map((subject) => {
              const percent = subject.totalHours > 0 ? (subject.hoursStudied / subject.totalHours) * 100 : 0;
              return (
                <div key={subject.id} className="rounded-lg border border-border/30 bg-background/40 p-2.5">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium">{subject.name}</span>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onUpdate(subject.id, subject.hoursStudied - 0.5)}><Minus className="h-3 w-3" /></Button>
                      <span className="w-14 text-center text-xs font-semibold">{subject.hoursStudied.toFixed(1)}h</span>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onUpdate(subject.id, subject.hoursStudied + 0.5)}><Plus className="h-3 w-3" /></Button>
                    </div>
                  </div>
                  <Progress value={percent} className="h-1.5" />
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
