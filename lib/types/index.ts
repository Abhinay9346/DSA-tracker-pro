export interface TimetableActivity {
  id: string;
  startTime: string;
  endTime: string;
  activity: string;
  completed: boolean;
}

export interface DSATopic {
  id: string;
  name: string;
  totalQuestions: number;
  solvedQuestions: number;
}

export interface LeetCodeStats {
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
  weeklyGoal: number;
  monthlyGoal: number;
  currentStreak: number;
}

export interface PlacementSubject {
  id: string;
  name: string;
  hoursStudied: number;
  totalHours: number;
}

export interface Habit {
  id: string;
  name: string;
  completed: boolean;
  streak: number;
}

export interface Goal {
  id: string;
  title: string;
  completed: boolean;
  category: 'short-term' | 'long-term';
}

export interface DailyLog {
  date: string;
  studyHours: number;
  dsaHours: number;
  placementHours: number;
  productivityScore: number;
}

export interface Notes {
  interviewQuestions: string;
  importantConcepts: string;
  revisionNotes: string;
}

export interface PomodoroSession {
  mode: '25/5' | '50/10' | 'custom';
  sessionsCompleted: number;
  focusTime: number;
}

export interface Gamification {
  xp: number;
  level: string;
}

export interface AppState {
  timetable: TimetableActivity[];
  dsaTopics: DSATopic[];
  leetCode: LeetCodeStats;
  placementSubjects: PlacementSubject[];
  habits: Habit[];
  goals: Goal[];
  weeklyLogs: DailyLog[];
  notes: Notes;
  pomodoro: PomodoroSession;
  gamification: Gamification;
}
