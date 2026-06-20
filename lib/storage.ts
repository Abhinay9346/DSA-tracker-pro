import { AppState, TimetableActivity, DSATopic, LeetCodeStats, PlacementSubject, Habit, Goal, Notes, PomodoroSession, Gamification, DailyLog } from './types';

const STORAGE_KEY = 'dsa-tracker-pro-data';

const defaultTimetable: TimetableActivity[] = [
  { id: '1', startTime: '05:00', endTime: '05:15', activity: 'Wake Up', completed: false },
  { id: '2', startTime: '05:15', endTime: '07:00', activity: 'DSA Practice', completed: false },
  { id: '3', startTime: '07:00', endTime: '07:30', activity: 'Breakfast', completed: false },
  { id: '4', startTime: '07:30', endTime: '16:30', activity: 'College', completed: false },
  { id: '5', startTime: '17:00', endTime: '19:00', activity: 'DSA + Coding', completed: false },
  { id: '6', startTime: '19:00', endTime: '20:00', activity: 'Dinner', completed: false },
  { id: '7', startTime: '20:00', endTime: '22:00', activity: 'Placement Preparation', completed: false },
  { id: '8', startTime: '22:30', endTime: '23:00', activity: 'Sleep', completed: false },
];

const defaultDSATopics: DSATopic[] = [
  { id: '1', name: 'Arrays', totalQuestions: 50, solvedQuestions: 0 },
  { id: '2', name: 'Strings', totalQuestions: 40, solvedQuestions: 0 },
  { id: '3', name: 'Hashing', totalQuestions: 30, solvedQuestions: 0 },
  { id: '4', name: 'Two Pointers', totalQuestions: 25, solvedQuestions: 0 },
  { id: '5', name: 'Sliding Window', totalQuestions: 20, solvedQuestions: 0 },
  { id: '6', name: 'Stack', totalQuestions: 25, solvedQuestions: 0 },
  { id: '7', name: 'Queue', totalQuestions: 20, solvedQuestions: 0 },
  { id: '8', name: 'Linked List', totalQuestions: 30, solvedQuestions: 0 },
  { id: '9', name: 'Trees', totalQuestions: 40, solvedQuestions: 0 },
  { id: '10', name: 'BST', totalQuestions: 25, solvedQuestions: 0 },
  { id: '11', name: 'Heap', totalQuestions: 20, solvedQuestions: 0 },
  { id: '12', name: 'Graph', totalQuestions: 35, solvedQuestions: 0 },
  { id: '13', name: 'Dynamic Programming', totalQuestions: 45, solvedQuestions: 0 },
];

const defaultLeetCode: LeetCodeStats = {
  easySolved: 0,
  mediumSolved: 0,
  hardSolved: 0,
  weeklyGoal: 10,
  monthlyGoal: 40,
  currentStreak: 0,
};

const defaultPlacementSubjects: PlacementSubject[] = [
  { id: '1', name: 'Aptitude', hoursStudied: 0, totalHours: 50 },
  { id: '2', name: 'Quantitative', hoursStudied: 0, totalHours: 40 },
  { id: '3', name: 'Logical Reasoning', hoursStudied: 0, totalHours: 30 },
  { id: '4', name: 'Verbal', hoursStudied: 0, totalHours: 30 },
  { id: '5', name: 'Technical Subjects', hoursStudied: 0, totalHours: 60 },
  { id: '6', name: 'DBMS', hoursStudied: 0, totalHours: 25 },
  { id: '7', name: 'OS', hoursStudied: 0, totalHours: 25 },
  { id: '8', name: 'CN', hoursStudied: 0, totalHours: 20 },
  { id: '9', name: 'OOPs', hoursStudied: 0, totalHours: 20 },
  { id: '10', name: 'SQL', hoursStudied: 0, totalHours: 15 },
];

const defaultHabits: Habit[] = [
  { id: '1', name: 'Wake up before 5 AM', completed: false, streak: 0 },
  { id: '2', name: 'Complete DSA Session 1', completed: false, streak: 0 },
  { id: '3', name: 'Complete DSA Session 2', completed: false, streak: 0 },
  { id: '4', name: 'Solve LeetCode Problem', completed: false, streak: 0 },
  { id: '5', name: 'Drink 4L Water', completed: false, streak: 0 },
  { id: '6', name: 'Sleep Before 10:30 PM', completed: false, streak: 0 },
];

const defaultGoals: Goal[] = [
  { id: '1', title: 'Solve 300 LeetCode Problems', completed: false, category: 'short-term' },
  { id: '2', title: 'Complete Striver DSA Sheet', completed: false, category: 'short-term' },
  { id: '3', title: 'Build 3 Projects', completed: false, category: 'short-term' },
  { id: '4', title: 'Crack Product Based Company', completed: false, category: 'long-term' },
  { id: '5', title: 'Get Internship', completed: false, category: 'long-term' },
  { id: '6', title: 'Achieve 10 LPA+', completed: false, category: 'long-term' },
];

const defaultNotes: Notes = {
  interviewQuestions: '',
  importantConcepts: '',
  revisionNotes: '',
};

const defaultPomodoro: PomodoroSession = {
  mode: '25/5',
  sessionsCompleted: 0,
  focusTime: 0,
};

const defaultGamification: Gamification = {
  xp: 0,
  level: 'Beginner',
};

function getDefaultWeeklyLogs(): DailyLog[] {
  const logs: DailyLog[] = [];
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  days.forEach((day) => {
    logs.push({
      date: day,
      studyHours: 0,
      dsaHours: 0,
      placementHours: 0,
      productivityScore: 0,
    });
  });
  return logs;
}

export function getInitialState(): AppState {
  if (typeof window === 'undefined') {
    return {
      timetable: defaultTimetable,
      dsaTopics: defaultDSATopics,
      leetCode: defaultLeetCode,
      placementSubjects: defaultPlacementSubjects,
      habits: defaultHabits,
      goals: defaultGoals,
      weeklyLogs: getDefaultWeeklyLogs(),
      notes: defaultNotes,
      pomodoro: defaultPomodoro,
      gamification: defaultGamification,
    };
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as AppState;
      return {
        timetable: parsed.timetable ?? defaultTimetable,
        dsaTopics: parsed.dsaTopics ?? defaultDSATopics,
        leetCode: parsed.leetCode ?? defaultLeetCode,
        placementSubjects: parsed.placementSubjects ?? defaultPlacementSubjects,
        habits: parsed.habits ?? defaultHabits,
        goals: parsed.goals ?? defaultGoals,
        weeklyLogs: parsed.weeklyLogs ?? getDefaultWeeklyLogs(),
        notes: parsed.notes ?? defaultNotes,
        pomodoro: parsed.pomodoro ?? defaultPomodoro,
        gamification: parsed.gamification ?? defaultGamification,
      };
    } catch {
      // ignore
    }
  }

  return {
    timetable: defaultTimetable,
    dsaTopics: defaultDSATopics,
    leetCode: defaultLeetCode,
    placementSubjects: defaultPlacementSubjects,
    habits: defaultHabits,
    goals: defaultGoals,
    weeklyLogs: getDefaultWeeklyLogs(),
    notes: defaultNotes,
    pomodoro: defaultPomodoro,
    gamification: defaultGamification,
  };
}

export function saveState(state: AppState) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

export function exportData(): string {
  const state = getInitialState();
  return JSON.stringify(state, null, 2);
}

export function importData(json: string): boolean {
  try {
    const parsed = JSON.parse(json) as AppState;
    saveState(parsed);
    return true;
  } catch {
    return false;
  }
}

export function resetData() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

export function getLevelFromXP(xp: number): string {
  if (xp >= 5000) return 'Placement Ready';
  if (xp >= 3000) return 'Advanced';
  if (xp >= 1500) return 'Consistent';
  if (xp >= 500) return 'Learner';
  return 'Beginner';
}

export function getXPForNextLevel(xp: number): number {
  if (xp >= 5000) return 5000;
  if (xp >= 3000) return 5000;
  if (xp >= 1500) return 3000;
  if (xp >= 500) return 1500;
  return 500;
}
