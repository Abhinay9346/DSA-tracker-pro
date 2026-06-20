'use client';

import { useAppState } from '@/hooks/use-app-state';
import { Navbar } from '@/components/navbar';
import { TodayProgress } from '@/components/dashboard/today-progress';
import { DailyTimetable } from '@/components/dashboard/daily-timetable';
import { DSATracker } from '@/components/dashboard/dsa-tracker';
import { LeetCodeTracker } from '@/components/dashboard/leetcode-tracker';
import { PlacementPrep } from '@/components/dashboard/placement-prep';
import { HabitTracker } from '@/components/dashboard/habit-tracker';
import { Goals } from '@/components/dashboard/goals';
import { WeeklyAnalytics } from '@/components/dashboard/weekly-analytics';
import { NotesSection } from '@/components/dashboard/notes-section';
import { PomodoroTimer } from '@/components/dashboard/pomodoro-timer';
import { GamificationBar } from '@/components/dashboard/gamification-bar';
import { DailyQuote } from '@/components/dashboard/daily-quote';
import { CountdownWidget } from '@/components/dashboard/countdown-widget';
import { ConfettiTrigger } from '@/components/confetti-trigger';
import { Skeleton } from '@/components/ui/skeleton';

export default function Home() {
  const app = useAppState();

  if (!app.mounted || !app.state) {
    return (
      <>
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-64 rounded-2xl" />
            ))}
          </div>
        </main>
      </>
    );
  }

  const allTasksDone = app.state.timetable.length > 0 && app.state.timetable.every((t) => t.completed);
  const allHabitsDone = app.state.habits.length > 0 && app.state.habits.every((h) => h.completed);

  return (
    <>
      <Navbar />
      <ConfettiTrigger trigger={allTasksDone && allHabitsDone} />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <GamificationBar gamification={app.state.gamification} />

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <DailyQuote />
          <CountdownWidget />
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <TodayProgress state={app.state} />
          <DailyTimetable
            timetable={app.state.timetable}
            onToggleComplete={app.toggleTimetableComplete}
            onAdd={app.addTimetableActivity}
            onEdit={app.editTimetableActivity}
            onDelete={app.deleteTimetableActivity}
          />
          <DSATracker topics={app.state.dsaTopics} onUpdate={app.updateDSATopic} />
          <LeetCodeTracker stats={app.state.leetCode} onUpdate={app.updateLeetCode} addXP={app.addXP} />
          <PlacementPrep subjects={app.state.placementSubjects} onUpdate={app.updatePlacementSubject} />
          <HabitTracker habits={app.state.habits} onToggle={app.toggleHabit} />
          <Goals goals={app.state.goals} onToggle={app.toggleGoal} onAdd={app.addGoal} onDelete={app.deleteGoal} />
          <WeeklyAnalytics logs={app.state.weeklyLogs} />
          <NotesSection notes={app.state.notes} onUpdate={app.updateNotes} />
          <PomodoroTimer pomodoro={app.state.pomodoro} onUpdate={app.updatePomodoro} addXP={app.addXP} />
        </div>
      </main>
    </>
  );
}
