'use client';

import { useState } from 'react';
import { Goal } from '@/lib/types';
import { motion } from 'framer-motion';
import { Target, CheckCircle2, Circle, Plus, Trash2, Save, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function Goals({ goals, onToggle, onAdd, onDelete }: { goals: Goal[]; onToggle: (id: string) => void; onAdd: (goal: Omit<Goal, 'id'>) => void; onDelete: (id: string) => void }) {
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'short-term' as 'short-term' | 'long-term' });

  const shortTerm = goals.filter((g) => g.category === 'short-term');
  const longTerm = goals.filter((g) => g.category === 'long-term');

  const handleAdd = () => {
    if (form.title.trim()) {
      onAdd({ title: form.title, completed: false, category: form.category });
      setForm({ title: '', category: 'short-term' });
      setAddOpen(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Target className="h-4 w-4 text-indigo-500" />
            Goals
          </CardTitle>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg"><Plus className="h-4 w-4" /></Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader><DialogTitle>Add Goal</DialogTitle></DialogHeader>
              <div className="space-y-3 pt-2">
                <Input placeholder="Goal title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
                <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v as 'short-term' | 'long-term' })}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="short-term">Short Term</SelectItem>
                    <SelectItem value="long-term">Long Term</SelectItem>
                  </SelectContent>
                </Select>
                <Button onClick={handleAdd} className="w-full">Add Goal</Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="max-h-80 overflow-y-auto pr-1">
          <div className="space-y-3">
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Short Term</div>
              <div className="space-y-1.5">
                {shortTerm.map((goal) => (
                  <div key={goal.id} className="flex items-center gap-2 rounded-lg border border-border/30 bg-background/40 px-2.5 py-2">
                    <button onClick={() => onToggle(goal.id)}>
                      {goal.completed ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
                    </button>
                    <span className={`flex-1 text-sm ${goal.completed ? 'line-through opacity-60' : ''}`}>{goal.title}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onDelete(goal.id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Long Term</div>
              <div className="space-y-1.5">
                {longTerm.map((goal) => (
                  <div key={goal.id} className="flex items-center gap-2 rounded-lg border border-border/30 bg-background/40 px-2.5 py-2">
                    <button onClick={() => onToggle(goal.id)}>
                      {goal.completed ? <CheckCircle2 className="h-4 w-4 text-green-500" /> : <Circle className="h-4 w-4 text-muted-foreground" />}
                    </button>
                    <span className={`flex-1 text-sm ${goal.completed ? 'line-through opacity-60' : ''}`}>{goal.title}</span>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onDelete(goal.id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
