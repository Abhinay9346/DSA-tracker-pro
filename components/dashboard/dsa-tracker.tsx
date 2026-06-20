'use client';

import { DSATopic } from '@/lib/types';
import { motion } from 'framer-motion';
import { Code2, Minus, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

export function DSATracker({ topics, onUpdate }: { topics: DSATopic[]; onUpdate: (id: string, solved: number) => void }) {
  const totalSolved = topics.reduce((acc, t) => acc + t.solvedQuestions, 0);
  const totalQuestions = topics.reduce((acc, t) => acc + t.totalQuestions, 0);
  const overallPercent = totalQuestions > 0 ? (totalSolved / totalQuestions) * 100 : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Code2 className="h-4 w-4 text-violet-500" />
            DSA Tracker
            <span className="ml-auto text-xs font-normal text-muted-foreground">{totalSolved}/{totalQuestions}</span>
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
            {topics.map((topic) => {
              const percent = topic.totalQuestions > 0 ? (topic.solvedQuestions / topic.totalQuestions) * 100 : 0;
              return (
                <div key={topic.id} className="rounded-lg border border-border/30 bg-background/40 p-2.5">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-sm font-medium">{topic.name}</span>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => onUpdate(topic.id, topic.solvedQuestions - 1)}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-10 text-center text-xs font-semibold">{topic.solvedQuestions}/{topic.totalQuestions}</span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={() => onUpdate(topic.id, topic.solvedQuestions + 1)}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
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
