'use client';

import { useState } from 'react';
import { TimetableActivity } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, CheckCircle2, Circle, Plus, Pencil, Trash2, Save, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

function timeToMinutes(time: string) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function isActive(start: string, end: string) {
  const now = new Date();
  const current = now.getHours() * 60 + now.getMinutes();
  const s = timeToMinutes(start);
  const e = timeToMinutes(end);
  return current >= s && current < e;
}

export function DailyTimetable({
  timetable,
  onToggleComplete,
  onAdd,
  onEdit,
  onDelete,
}: {
  timetable: TimetableActivity[];
  onToggleComplete: (id: string) => void;
  onAdd: (activity: Omit<TimetableActivity, 'id'>) => void;
  onEdit: (id: string, activity: Partial<TimetableActivity>) => void;
  onDelete: (id: string) => void;
}) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ startTime: '', endTime: '', activity: '' });
  const [addOpen, setAddOpen] = useState(false);
  const [addForm, setAddForm] = useState({ startTime: '', endTime: '', activity: '' });

  const sorted = [...timetable].sort((a, b) => timeToMinutes(a.startTime) - timeToMinutes(b.startTime));

  const startEdit = (item: TimetableActivity) => {
    setEditingId(item.id);
    setEditForm({ startTime: item.startTime, endTime: item.endTime, activity: item.activity });
  };

  const saveEdit = () => {
    if (editingId) {
      onEdit(editingId, editForm);
      setEditingId(null);
    }
  };

  const handleAdd = () => {
    if (addForm.startTime && addForm.endTime && addForm.activity) {
      onAdd({ ...addForm, completed: false });
      setAddForm({ startTime: '', endTime: '', activity: '' });
      setAddOpen(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <Clock className="h-4 w-4 text-cyan-500" />
            Daily Timetable
          </CardTitle>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                <Plus className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add Activity</DialogTitle>
              </DialogHeader>
              <div className="space-y-3 pt-2">
                <div className="grid grid-cols-2 gap-2">
                  <Input type="time" value={addForm.startTime} onChange={(e) => setAddForm({ ...addForm, startTime: e.target.value })} />
                  <Input type="time" value={addForm.endTime} onChange={(e) => setAddForm({ ...addForm, endTime: e.target.value })} />
                </div>
                <Input placeholder="Activity name" value={addForm.activity} onChange={(e) => setAddForm({ ...addForm, activity: e.target.value })} />
                <Button onClick={handleAdd} className="w-full">Add Activity</Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent className="max-h-80 overflow-y-auto pr-1">
          <div className="space-y-2">
            <AnimatePresence>
              {sorted.map((item) => {
                const active = isActive(item.startTime, item.endTime);
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`group flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors ${
                      active ? 'border-blue-500/30 bg-blue-500/5' : 'border-border/40 bg-background/40'
                    } ${item.completed ? 'opacity-60' : ''}`}
                  >
                    <button onClick={() => onToggleComplete(item.id)} className="shrink-0">
                      {item.completed ? (
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                      ) : (
                        <Circle className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>

                    {editingId === item.id ? (
                      <div className="flex flex-1 items-center gap-2">
                        <div className="grid grid-cols-2 gap-1">
                          <Input type="time" size={5} value={editForm.startTime} onChange={(e) => setEditForm({ ...editForm, startTime: e.target.value })} className="h-7 px-1 text-xs" />
                          <Input type="time" size={5} value={editForm.endTime} onChange={(e) => setEditForm({ ...editForm, endTime: e.target.value })} className="h-7 px-1 text-xs" />
                        </div>
                        <Input value={editForm.activity} onChange={(e) => setEditForm({ ...editForm, activity: e.target.value })} className="h-7 text-xs" />
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={saveEdit}><Save className="h-3.5 w-3.5" /></Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setEditingId(null)}><X className="h-3.5 w-3.5" /></Button>
                      </div>
                    ) : (
                      <>
                        <div className="shrink-0 text-xs font-medium text-muted-foreground">
                          {item.startTime} - {item.endTime}
                        </div>
                        <div className={`flex-1 text-sm font-medium ${item.completed ? 'line-through' : ''}`}>
                          {item.activity}
                          {active && <span className="ml-2 rounded-full bg-blue-500/10 px-1.5 py-0.5 text-[10px] text-blue-500">Active</span>}
                        </div>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => startEdit(item)}><Pencil className="h-3 w-3" /></Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onDelete(item.id)}><Trash2 className="h-3 w-3 text-destructive" /></Button>
                        </div>
                      </>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
