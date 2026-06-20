'use client';

import { useState } from 'react';
import { LeetCodeStats } from '@/lib/types';
import { motion } from 'framer-motion';
import { Trophy, Flame, Target, Minus, Plus, Save, Pencil } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#22c55e', '#eab308', '#ef4444'];

export function LeetCodeTracker({ stats, onUpdate, addXP }: { stats: LeetCodeStats; onUpdate: (s: Partial<LeetCodeStats>) => void; addXP: (n: number) => void }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(stats);

  const totalSolved = stats.easySolved + stats.mediumSolved + stats.hardSolved;
  const data = [
    { name: 'Easy', value: stats.easySolved },
    { name: 'Medium', value: stats.mediumSolved },
    { name: 'Hard', value: stats.hardSolved },
  ];

  const save = () => {
    onUpdate(form);
    setEditing(false);
    addXP(20);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Trophy className="h-4 w-4 text-orange-500" />
            LeetCode Tracker
          </CardTitle>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { if (editing) save(); else { setForm(stats); setEditing(true); } }}>
            {editing ? <Save className="h-4 w-4" /> : <Pencil className="h-4 w-4" />}
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          {editing ? (
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1"><label className="text-xs text-muted-foreground">Easy</label><Input type="number" value={form.easySolved} onChange={(e) => setForm({ ...form, easySolved: Number(e.target.value) })} /></div>
              <div className="space-y-1"><label className="text-xs text-muted-foreground">Medium</label><Input type="number" value={form.mediumSolved} onChange={(e) => setForm({ ...form, mediumSolved: Number(e.target.value) })} /></div>
              <div className="space-y-1"><label className="text-xs text-muted-foreground">Hard</label><Input type="number" value={form.hardSolved} onChange={(e) => setForm({ ...form, hardSolved: Number(e.target.value) })} /></div>
              <div className="space-y-1"><label className="text-xs text-muted-foreground">Weekly Goal</label><Input type="number" value={form.weeklyGoal} onChange={(e) => setForm({ ...form, weeklyGoal: Number(e.target.value) })} /></div>
              <div className="space-y-1"><label className="text-xs text-muted-foreground">Monthly Goal</label><Input type="number" value={form.monthlyGoal} onChange={(e) => setForm({ ...form, monthlyGoal: Number(e.target.value) })} /></div>
              <div className="space-y-1"><label className="text-xs text-muted-foreground">Streak</label><Input type="number" value={form.currentStreak} onChange={(e) => setForm({ ...form, currentStreak: Number(e.target.value) })} /></div>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-center">
                <div className="h-32 w-32">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={data} cx="50%" cy="50%" innerRadius={30} outerRadius={55} dataKey="value" stroke="none">
                        {data.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="ml-4 space-y-2">
                  <div className="flex items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-green-500" /> Easy: {stats.easySolved}</div>
                  <div className="flex items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-yellow-500" /> Medium: {stats.mediumSolved}</div>
                  <div className="flex items-center gap-2 text-sm"><span className="h-2.5 w-2.5 rounded-full bg-red-500" /> Hard: {stats.hardSolved}</div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="rounded-xl bg-background/60 p-3 text-center">
                  <div className="text-lg font-bold">{totalSolved}</div>
                  <div className="text-[10px] text-muted-foreground">Total Solved</div>
                </div>
                <div className="rounded-xl bg-background/60 p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-lg font-bold"><Flame className="h-4 w-4 text-orange-500" />{stats.currentStreak}</div>
                  <div className="text-[10px] text-muted-foreground">Day Streak</div>
                </div>
                <div className="rounded-xl bg-background/60 p-3 text-center">
                  <div className="flex items-center justify-center gap-1 text-lg font-bold"><Target className="h-4 w-4 text-blue-500" />{stats.weeklyGoal}</div>
                  <div className="text-[10px] text-muted-foreground">Weekly Goal</div>
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
