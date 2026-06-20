'use client';

import { DailyLog } from '@/lib/types';
import { motion } from 'framer-motion';
import { BarChart3 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

export function WeeklyAnalytics({ logs }: { logs: DailyLog[] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base font-semibold">
            <BarChart3 className="h-4 w-4 text-blue-500" />
            Weekly Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={logs} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-muted/20" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="studyHours" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Study Hours" />
                <Bar dataKey="dsaHours" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="DSA Hours" />
                <Bar dataKey="placementHours" fill="#10b981" radius={[4, 4, 0, 0]} name="Placement Hours" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
