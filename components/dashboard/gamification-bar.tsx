'use client';

import { Gamification } from '@/lib/types';
import { getXPForNextLevel } from '@/lib/storage';
import { motion } from 'framer-motion';
import { Trophy, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export function GamificationBar({ gamification }: { gamification: Gamification }) {
  const nextXP = getXPForNextLevel(gamification.xp);
  const prevXP = gamification.xp >= 5000 ? 5000 : gamification.xp >= 3000 ? 3000 : gamification.xp >= 1500 ? 1500 : gamification.xp >= 500 ? 500 : 0;
  const progress = nextXP === prevXP ? 100 : ((gamification.xp - prevXP) / (nextXP - prevXP)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-3 rounded-2xl border border-border/50 bg-card/60 p-4 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow-lg shadow-yellow-500/20">
          <Trophy className="h-5 w-5 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold">{gamification.level}</span>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {gamification.xp} XP
            </span>
          </div>
          <div className="mt-1.5 w-48 sm:w-64">
            <Progress value={progress} className="h-2" />
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <Zap className="h-3.5 w-3.5 text-yellow-500" />
        <span>{nextXP - gamification.xp} XP to next level</span>
      </div>
    </motion.div>
  );
}
