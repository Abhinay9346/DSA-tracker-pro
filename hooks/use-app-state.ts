'use client';

import { useState, useEffect, useCallback } from 'react';
import { AppState, TimetableActivity, DSATopic, Habit, Goal, Notes, LeetCodeStats, PlacementSubject, PomodoroSession, Gamification } from '@/lib/types';
import { getInitialState, saveState, getLevelFromXP } from '@/lib/storage';

export function useAppState() {
  const [state, setState] = useState<AppState | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setState(getInitialState());
    setMounted(true);
  }, []);

  const persist = useCallback((newState: AppState) => {
    setState(newState);
    saveState(newState);
  }, []);

  const addXP = useCallback((amount: number) => {
    setState((prev) => {
      if (!prev) return prev;
      const newXP = prev.gamification.xp + amount;
      const newState: AppState = {
        ...prev,
        gamification: {
          xp: newXP,
          level: getLevelFromXP(newXP),
        },
      };
      saveState(newState);
      return newState;
    });
  }, []);

  const toggleTimetableComplete = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = prev.timetable.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      );
      const item = updated.find((t) => t.id === id);
      if (item?.completed) addXP(10);
      const newState = { ...prev, timetable: updated };
      saveState(newState);
      return newState;
    });
  }, [addXP]);

  const addTimetableActivity = useCallback((activity: Omit<TimetableActivity, 'id'>) => {
    setState((prev) => {
      if (!prev) return prev;
      const newActivity: TimetableActivity = { ...activity, id: crypto.randomUUID() };
      const newState = { ...prev, timetable: [...prev.timetable, newActivity] };
      saveState(newState);
      return newState;
    });
  }, []);

  const editTimetableActivity = useCallback((id: string, activity: Partial<TimetableActivity>) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = prev.timetable.map((t) =>
        t.id === id ? { ...t, ...activity } : t
      );
      const newState = { ...prev, timetable: updated };
      saveState(newState);
      return newState;
    });
  }, []);

  const deleteTimetableActivity = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const newState = { ...prev, timetable: prev.timetable.filter((t) => t.id !== id) };
      saveState(newState);
      return newState;
    });
  }, []);

  const updateDSATopic = useCallback((id: string, solved: number) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = prev.dsaTopics.map((t) =>
        t.id === id ? { ...t, solvedQuestions: Math.min(solved, t.totalQuestions) } : t
      );
      const newState = { ...prev, dsaTopics: updated };
      saveState(newState);
      return newState;
    });
  }, []);

  const updateLeetCode = useCallback((stats: Partial<LeetCodeStats>) => {
    setState((prev) => {
      if (!prev) return prev;
      const newState = { ...prev, leetCode: { ...prev.leetCode, ...stats } };
      saveState(newState);
      return newState;
    });
  }, []);

  const updatePlacementSubject = useCallback((id: string, hours: number) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = prev.placementSubjects.map((s) =>
        s.id === id ? { ...s, hoursStudied: Math.max(0, hours) } : s
      );
      const newState = { ...prev, placementSubjects: updated };
      saveState(newState);
      return newState;
    });
  }, []);

  const toggleHabit = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = prev.habits.map((h) => {
        if (h.id !== id) return h;
        const completed = !h.completed;
        return { ...h, completed, streak: completed ? h.streak + 1 : Math.max(0, h.streak - 1) };
      });
      const item = updated.find((h) => h.id === id);
      if (item?.completed) addXP(10);
      const newState = { ...prev, habits: updated };
      saveState(newState);
      return newState;
    });
  }, [addXP]);

  const toggleGoal = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = prev.goals.map((g) =>
        g.id === id ? { ...g, completed: !g.completed } : g
      );
      const item = updated.find((g) => g.id === id);
      if (item?.completed) addXP(50);
      const newState = { ...prev, goals: updated };
      saveState(newState);
      return newState;
    });
  }, [addXP]);

  const addGoal = useCallback((goal: Omit<Goal, 'id'>) => {
    setState((prev) => {
      if (!prev) return prev;
      const newGoal: Goal = { ...goal, id: crypto.randomUUID() };
      const newState = { ...prev, goals: [...prev.goals, newGoal] };
      saveState(newState);
      return newState;
    });
  }, []);

  const deleteGoal = useCallback((id: string) => {
    setState((prev) => {
      if (!prev) return prev;
      const newState = { ...prev, goals: prev.goals.filter((g) => g.id !== id) };
      saveState(newState);
      return newState;
    });
  }, []);

  const updateNotes = useCallback((notes: Partial<Notes>) => {
    setState((prev) => {
      if (!prev) return prev;
      const newState = { ...prev, notes: { ...prev.notes, ...notes } };
      saveState(newState);
      return newState;
    });
  }, []);

  const updatePomodoro = useCallback((pomodoro: Partial<PomodoroSession>) => {
    setState((prev) => {
      if (!prev) return prev;
      const newState = { ...prev, pomodoro: { ...prev.pomodoro, ...pomodoro } };
      saveState(newState);
      return newState;
    });
  }, []);

  const updateGamification = useCallback((gamification: Partial<Gamification>) => {
    setState((prev) => {
      if (!prev) return prev;
      const newState = { ...prev, gamification: { ...prev.gamification, ...gamification } };
      saveState(newState);
      return newState;
    });
  }, []);

  const updateWeeklyLog = useCallback((dayIndex: number, log: Partial<AppState['weeklyLogs'][0]>) => {
    setState((prev) => {
      if (!prev) return prev;
      const updated = [...prev.weeklyLogs];
      updated[dayIndex] = { ...updated[dayIndex], ...log };
      const newState = { ...prev, weeklyLogs: updated };
      saveState(newState);
      return newState;
    });
  }, []);

  return {
    state,
    mounted,
    addXP,
    toggleTimetableComplete,
    addTimetableActivity,
    editTimetableActivity,
    deleteTimetableActivity,
    updateDSATopic,
    updateLeetCode,
    updatePlacementSubject,
    toggleHabit,
    toggleGoal,
    addGoal,
    deleteGoal,
    updateNotes,
    updatePomodoro,
    updateGamification,
    updateWeeklyLog,
    setState: persist,
  };
}
