'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

function Countdown({ targetDate, label }: { targetDate: Date; label: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;
      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <div className="flex flex-col items-center">
      <div className="mb-1 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
        <Calendar className="h-3 w-3" />
        {label}
      </div>
      <div className="flex gap-2">
        {[
          { value: timeLeft.days, label: 'D' },
          { value: timeLeft.hours, label: 'H' },
          { value: timeLeft.minutes, label: 'M' },
          { value: timeLeft.seconds, label: 'S' },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center rounded-lg bg-background/60 px-2 py-1.5">
            <span className="text-lg font-bold tabular-nums">{String(item.value).padStart(2, '0')}</span>
            <span className="text-[9px] text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CountdownWidget() {
  const internshipDate = new Date();
  internshipDate.setMonth(internshipDate.getMonth() + 3);
  internshipDate.setDate(1);

  const placementDate = new Date();
  placementDate.setMonth(placementDate.getMonth() + 6);
  placementDate.setDate(15);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
      <Card className="overflow-hidden border-border/50 bg-card/60 backdrop-blur-sm">
        <CardContent className="flex items-center justify-around py-4">
          <Countdown targetDate={internshipDate} label="Internship Goal" />
          <div className="h-10 w-px bg-border" />
          <Countdown targetDate={placementDate} label="Placement Season" />
        </CardContent>
      </Card>
    </motion.div>
  );
}
