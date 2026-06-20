'use client';

import { useAppState } from '@/hooks/use-app-state';
import { Navbar } from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from 'recharts';
import { BookOpen, Briefcase, TrendingUp, Target, Award } from 'lucide-react';

const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444', '#ec4899'];

export default function AnalyticsPage() {
  const app = useAppState();

  if (!app.mounted || !app.state) {
    return (
      <>
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="grid gap-4 md:grid-cols-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-72 rounded-2xl" />
            ))}
          </div>
        </main>
      </>
    );
  }

  const { weeklyLogs, dsaTopics, placementSubjects, leetCode, gamification, goals, habits } = app.state;

  const totalDSASolved = dsaTopics.reduce((acc, t) => acc + t.solvedQuestions, 0);
  const totalDSAQuestions = dsaTopics.reduce((acc, t) => acc + t.totalQuestions, 0);
  const dsaPercent = totalDSAQuestions > 0 ? (totalDSASolved / totalDSAQuestions) * 100 : 0;

  const placementTotal = placementSubjects.reduce((acc, s) => acc + s.totalHours, 0);
  const placementStudied = placementSubjects.reduce((acc, s) => acc + s.hoursStudied, 0);
  const placementPercent = placementTotal > 0 ? (placementStudied / placementTotal) * 100 : 0;

  const totalSolved = leetCode.easySolved + leetCode.mediumSolved + leetCode.hardSolved;
  const leetcodeData = [
    { name: 'Easy', value: leetCode.easySolved },
    { name: 'Medium', value: leetCode.mediumSolved },
    { name: 'Hard', value: leetCode.hardSolved },
  ];

  const dsaData = dsaTopics.map((t) => ({
    name: t.name,
    solved: t.solvedQuestions,
    total: t.totalQuestions,
    percent: t.totalQuestions > 0 ? Math.round((t.solvedQuestions / t.totalQuestions) * 100) : 0,
  }));

  const placementData = placementSubjects.map((s) => ({
    name: s.name,
    studied: s.hoursStudied,
    total: s.totalHours,
    percent: s.totalHours > 0 ? Math.round((s.hoursStudied / s.totalHours) * 100) : 0,
  }));

  const goalsCompleted = goals.filter((g) => g.completed).length;
  const habitsCompletedToday = habits.filter((h) => h.completed).length;

  const readinessScore = Math.round(
    (dsaPercent * 0.35 + placementPercent * 0.35 + Math.min(totalSolved / 3, 100) * 0.3)
  );

  const radarData = [
    { subject: 'DSA', A: Math.min(dsaPercent, 100) },
    { subject: 'Placement', A: Math.min(placementPercent, 100) },
    { subject: 'LeetCode', A: Math.min(totalSolved / 3, 100) },
    { subject: 'Habits', A: habits.length > 0 ? (habitsCompletedToday / habits.length) * 100 : 0 },
    { subject: 'Goals', A: goals.length > 0 ? (goalsCompleted / goals.length) * 100 : 0 },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
            <p className="text-sm text-muted-foreground">Deep dive into your preparation metrics</p>
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-card/60 border border-border/50 px-4 py-2 backdrop-blur-sm">
            <Award className="h-5 w-5 text-yellow-500" />
            <div>
              <div className="text-xs text-muted-foreground">Readiness Score</div>
              <div className="text-lg font-bold">{readinessScore}/100</div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <TrendingUp className="h-4 w-4 text-blue-500" />
                  Weekly Study Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={weeklyLogs} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-muted/20" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                      <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))' }} />
                      <Bar dataKey="studyHours" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Study Hours" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <BookOpen className="h-4 w-4 text-violet-500" />
                  DSA Progress by Topic
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={dsaData} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-muted/20" />
                      <XAxis dataKey="name" tick={{ fontSize: 10 }} stroke="currentColor" className="text-muted-foreground" />
                      <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))' }} />
                      <Bar dataKey="solved" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Solved" />
                      <Bar dataKey="total" fill="#c4b5fd" radius={[4, 4, 0, 0]} name="Total" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <Briefcase className="h-4 w-4 text-emerald-500" />
                  Placement Prep Progress
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={placementData} layout="vertical" margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-muted/20" />
                      <XAxis type="number" tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 10 }} stroke="currentColor" className="text-muted-foreground" width={90} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))' }} />
                      <Bar dataKey="studied" fill="#10b981" radius={[0, 4, 4, 0]} name="Studied" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <Target className="h-4 w-4 text-orange-500" />
                  LeetCode Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={leetcodeData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                        {leetcodeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <Award className="h-4 w-4 text-yellow-500" />
                  Placement Readiness Radar
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="currentColor" className="text-muted/20" />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
                      <PolarRadiusAxis tick={{ fontSize: 10 }} />
                      <Radar name="Readiness" dataKey="A" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card className="border-border/50 bg-card/60 backdrop-blur-sm">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                  <TrendingUp className="h-4 w-4 text-cyan-500" />
                  Productivity Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weeklyLogs} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-muted/20" />
                      <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                      <YAxis tick={{ fontSize: 12 }} stroke="currentColor" className="text-muted-foreground" />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(var(--border))', background: 'hsl(var(--card))' }} />
                      <Line type="monotone" dataKey="productivityScore" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} name="Productivity" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </main>
    </>
  );
}
