import { useCallback, useEffect, useState } from 'react';
import { SkillLevel } from '../types/cricket';

export interface QuizScoreRecord {
  level: SkillLevel;
  score: number;
  total: number;
  date: string;
}

export interface LearningProgressState {
  completedModules: string[];
  recentModules: { id: string; title: string; path: string; visitedAt: string }[];
  quizScores: QuizScoreRecord[];
}

const STORAGE_KEY = 'knowcrics_learning_progress_v1';

const DEFAULT_STATE: LearningProgressState = {
  completedModules: [],
  recentModules: [],
  quizScores: [],
};

export const LEARNING_MODULES = [
  { id: 'basics', title: 'Cricket Basics', path: '/learn/basics', step: 1 },
  { id: 'rules', title: 'Rules & Dismissals', path: '/learn/rules', step: 2 },
  { id: 'equipment', title: 'Equipment Explorer', path: '/learn/equipment', step: 3 },
  { id: 'batting', title: 'Batting Masterclass', path: '/learn/batting', step: 4 },
  { id: 'bowling', title: 'Bowling Masterclass', path: '/learn/bowling', step: 5 },
  { id: 'fielding', title: 'Fielding & Keeping', path: '/learn/fielding', step: 6 },
  { id: 'cricket-ground', title: '3D Cricket Ground', path: '/learn/cricket-ground', step: 7 },
  { id: 'formats', title: 'Cricket Formats', path: '/formats', step: 8 },
  { id: 'history', title: 'Cricket History', path: '/learn/history', step: 9 },
  { id: 'quiz', title: 'Cricket Quiz', path: '/learn/quiz', step: 10 },
];

function loadProgress(): LearningProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      completedModules: Array.isArray(parsed.completedModules) ? parsed.completedModules : [],
      recentModules: Array.isArray(parsed.recentModules) ? parsed.recentModules : [],
      quizScores: Array.isArray(parsed.quizScores) ? parsed.quizScores : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgressState>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const markModuleVisited = useCallback((id: string, title: string, path: string) => {
    setProgress((prev) => {
      const filtered = prev.recentModules.filter((m) => m.id !== id);
      const updatedRecent = [
        { id, title, path, visitedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, 5);
      return { ...prev, recentModules: updatedRecent };
    });
  }, []);

  const toggleModuleCompleted = useCallback((id: string) => {
    setProgress((prev) => {
      const exists = prev.completedModules.includes(id);
      const completedModules = exists
        ? prev.completedModules.filter((m) => m !== id)
        : [...prev.completedModules, id];
      return { ...prev, completedModules };
    });
  }, []);

  const saveQuizScore = useCallback((level: SkillLevel, score: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: [
        { level, score, total, date: new Date().toISOString() },
        ...prev.quizScores,
      ].slice(0, 12),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_STATE);
  }, []);

  const totalModules = LEARNING_MODULES.length;
  const completedCount = progress.completedModules.length;
  const completionPercent = Math.round((completedCount / totalModules) * 100);
  const recommendedNext =
    LEARNING_MODULES.find((m) => !progress.completedModules.includes(m.id)) ||
    LEARNING_MODULES[0];

  return {
    progress,
    totalModules,
    completedCount,
    completionPercent,
    recommendedNext,
    markModuleVisited,
    toggleModuleCompleted,
    saveQuizScore,
    resetProgress,
  };
}
