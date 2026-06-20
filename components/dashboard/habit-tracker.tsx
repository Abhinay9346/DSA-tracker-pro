'use client';

import { Habit } from '@/lib/types';
import { motion } from 'framer-motion';
import { CheckSquare, Square, Flame } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function HabitTracker({ habits, onToggle }: { habits: Habit[]; onToggle: (id: string) => void }) {
  const completed = habits.filter((h) => h.completed).length;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <CheckSquare className="h-4 w-4 text-pink-500" />
            Habit Tracker
            <span className="ml-auto text-xs font-normal text-muted-foreground">{completed}/{habits.length}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {habits.map((habit) => (
              <motion.button
                key={habit.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => onToggle(habit.id)}
                className={`flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  habit.completed
                    ? 'border-green-500/30 bg-green-500/5'
                    : 'border-border/40 bg-background/40 hover:bg-background/60'
                }`}
              >
                {habit.completed ? (
                  <CheckSquare className="h-5 w-5 shrink-0 text-green-500" />
                ) : (
                  <Square className="h-5 w-5 shrink-0 text-muted-foreground" />
                )}
                <div className="flex-1">
                  <div className={`text-sm font-medium ${habit.completed ? 'line-through opacity-60' : ''}`}>
                    {habit.name}
                  </div>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-orange-500/10 px-2 py-0.5 text-xs font-medium text-orange-500">
                  <Flame className="h-3 w-3" />
                  {habit.streak}
                </div>
              </motion.button>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
