import { useState, useEffect } from 'react';
import { subjectsData } from '@/data/subjects';

type MasteryLevel = 'weak' | 'developing' | 'good' | 'mastered';

export interface VivaQARecord {
  question: string;
  answer: string;
  evaluation: 'correct' | 'partial' | 'incorrect';
  feedback: string;
  keyPoint: string;
  score: number;
}

export interface VivaHistoryEntry {
  id: string;
  topic: string;
  subject: string;
  date: string;
  accuracy: number;
  totalScore: number;
  totalQuestions: number;
  xpEarned: number;
  records: VivaQARecord[];
}

export interface TopicProgress {
  preScore: number | null;
  postScore: number | null;
  masteryLevel: MasteryLevel | null;
  completed: boolean;
  lastOpenedAt: string | null;
  revisedAt: string | null;
  revisionDueAt: string | null;
  attempts: number;
}

export interface ProgressData {
  [topicSlug: string]: TopicProgress;
}

export interface FlashcardQueue {
  [topicSlug: string]: {
    dueCardIndices: number[];
    lastStudiedAt: string | null;
  };
}

const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  preScore: null,
  postScore: null,
  masteryLevel: null,
  completed: false,
  lastOpenedAt: null,
  revisedAt: null,
  revisionDueAt: null,
  attempts: 0,
};

export function useProgress() {
  const [progress, setProgressState] = useState<ProgressData>({});
  const [xp, setXpState] = useState(0);
  const [streak, setStreakState] = useState(0);
  const [flashcardQueues, setFlashcardQueues] = useState<FlashcardQueue>({});
  const [vivaHistory, setVivaHistoryState] = useState<VivaHistoryEntry[]>([]);

  useEffect(() => {
    try {
      const storedProgress = localStorage.getItem('dg_progress');
      if (storedProgress) setProgressState(JSON.parse(storedProgress));

      const storedXp = localStorage.getItem('dg_xp');
      if (storedXp) setXpState(parseInt(storedXp, 10));

      const storedStreak = localStorage.getItem('dg_streak');
      const storedLastActive = localStorage.getItem('dg_last_active');

      const today = new Date().toISOString().split('T')[0];

      if (storedLastActive) {
        const lastDate = new Date(storedLastActive + 'T00:00:00');
        const todayDate = new Date(today + 'T00:00:00');
        const diffDays = Math.round((todayDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24));

        if (diffDays === 0) {
          if (storedStreak) setStreakState(parseInt(storedStreak, 10));
        } else if (diffDays === 1) {
          const newStreak = (parseInt(storedStreak || '0', 10)) + 1;
          setStreakState(newStreak);
          localStorage.setItem('dg_streak', newStreak.toString());
          localStorage.setItem('dg_last_active', today);
        } else {
          setStreakState(1);
          localStorage.setItem('dg_streak', '1');
          localStorage.setItem('dg_last_active', today);
        }
      } else {
        setStreakState(1);
        localStorage.setItem('dg_last_active', today);
        localStorage.setItem('dg_streak', '1');
      }

      const storedQueues = localStorage.getItem('dg_flashcard_queues');
      if (storedQueues) setFlashcardQueues(JSON.parse(storedQueues));

      const storedVivaHistory = localStorage.getItem('dg_viva_history');
      if (storedVivaHistory) setVivaHistoryState(JSON.parse(storedVivaHistory));

    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
    }
  }, []);

  const saveProgress = (newProgress: ProgressData) => {
    setProgressState(newProgress);
    localStorage.setItem('dg_progress', JSON.stringify(newProgress));
  };

  const saveFlashcardQueues = (newQueues: FlashcardQueue) => {
    setFlashcardQueues(newQueues);
    localStorage.setItem('dg_flashcard_queues', JSON.stringify(newQueues));
  };

  const getTopicProgress = (topicSlug: string): TopicProgress => {
    return progress[topicSlug] || { ...DEFAULT_TOPIC_PROGRESS };
  };

  const setTopicProgress = (topicSlug: string, newTopicProgress: Partial<TopicProgress>) => {
    const current = getTopicProgress(topicSlug);
    const updated = { ...current, ...newTopicProgress };
    saveProgress({ ...progress, [topicSlug]: updated });
  };

  const getMasteryLevel = (score: number | null): MasteryLevel | null => {
    if (score === null) return null;
    if (score < 40) return 'weak';
    if (score < 60) return 'developing';
    if (score < 80) return 'good';
    return 'mastered';
  };

  const getRevisionDueDays = (score: number): number => {
    if (score < 40) return 1;
    if (score < 60) return 3;
    if (score < 80) return 7;
    return 15;
  };

  const getRevisionDueDate = (score: number): Date => {
    const date = new Date();
    date.setDate(date.getDate() + getRevisionDueDays(score));
    return date;
  };

  const isRevisionDue = (topicSlug: string): boolean => {
    const tp = getTopicProgress(topicSlug);
    if (!tp.revisionDueAt) return false;
    return new Date() >= new Date(tp.revisionDueAt);
  };

  const getTopicsDueForRevision = (): string[] => {
    return Object.keys(progress).filter(slug => isRevisionDue(slug));
  };

  const addXp = (amount: number) => {
    const newXp = xp + amount;
    setXpState(newXp);
    localStorage.setItem('dg_xp', newXp.toString());
  };

  const markTopicOpened = (topicSlug: string) => {
    const current = getTopicProgress(topicSlug);
    if (!current.lastOpenedAt) {
      addXp(10);
    }
    setTopicProgress(topicSlug, { lastOpenedAt: new Date().toISOString() });
  };

  const recordQuizScore = (topicSlug: string, type: 'pretest' | 'posttest', score: number) => {
    const current = getTopicProgress(topicSlug);
    const updates: Partial<TopicProgress> = { attempts: current.attempts + 1 };

    if (type === 'pretest') {
      updates.preScore = score;
    } else {
      updates.postScore = score;
      const prevMastery = current.masteryLevel;
      updates.masteryLevel = getMasteryLevel(score);
      updates.completed = true;
      updates.revisedAt = new Date().toISOString();
      const dueDate = getRevisionDueDate(score);
      updates.revisionDueAt = dueDate.toISOString();

      addXp(50);
      if (updates.masteryLevel === 'mastered' && prevMastery !== 'mastered') {
        addXp(100);
      }
    }

    setTopicProgress(topicSlug, updates);
  };

  const markRevisionDone = (topicSlug: string, score: number) => {
    const dueDate = getRevisionDueDate(score);
    setTopicProgress(topicSlug, {
      revisedAt: new Date().toISOString(),
      revisionDueAt: dueDate.toISOString(),
      masteryLevel: getMasteryLevel(score),
    });
    addXp(25);
  };

  const updateFlashcardQueue = (topicSlug: string, totalCards: number, missedIndices: number[]) => {
    const now = new Date().toISOString();
    const updated: FlashcardQueue = {
      ...flashcardQueues,
      [topicSlug]: {
        dueCardIndices: missedIndices.length > 0 ? missedIndices : Array.from({ length: totalCards }, (_, i) => i),
        lastStudiedAt: now,
      }
    };
    saveFlashcardQueues(updated);
  };

  const getFlashcardQueue = (topicSlug: string, totalCards: number): number[] => {
    const q = flashcardQueues[topicSlug];
    if (!q) return Array.from({ length: totalCards }, (_, i) => i);
    if (q.dueCardIndices.length === 0) return Array.from({ length: totalCards }, (_, i) => i);
    return q.dueCardIndices;
  };

  const saveVivaSession = (entry: Omit<VivaHistoryEntry, 'id' | 'date'>) => {
    const newEntry: VivaHistoryEntry = {
      ...entry,
      id: `viva_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      date: new Date().toISOString(),
    };
    const updated = [newEntry, ...vivaHistory].slice(0, 50);
    setVivaHistoryState(updated);
    localStorage.setItem('dg_viva_history', JSON.stringify(updated));
  };

  const getTopicSubjectMap = (): Record<string, string> => {
    const map: Record<string, string> = {};
    subjectsData.forEach(s => {
      s.units.forEach(u => {
        u.topics.forEach(t => {
          map[t.slug] = s.slug;
        });
      });
    });
    return map;
  };

  const getBadges = (): string[] => {
    const badges: string[] = [];
    if (streak >= 3) badges.push('Streak Master');
    if (streak >= 7) badges.push('Revision Champion');

    const masteredTopics = Object.values(progress).filter(p => p.masteryLevel === 'mastered').length;
    if (masteredTopics >= 5) badges.push('Knowledge Explorer');

    const topicSubjectMap = getTopicSubjectMap();
    let histologyMastered = 0;
    let pathologyMastered = 0;
    let anatomyMastered = 0;

    Object.keys(progress).forEach(topicSlug => {
      if (progress[topicSlug].masteryLevel === 'mastered') {
        const subjectSlug = topicSubjectMap[topicSlug];
        if (subjectSlug === 'dental-histology') histologyMastered++;
        if (subjectSlug === 'oral-pathology') pathologyMastered++;
        if (subjectSlug === 'dental-anatomy') anatomyMastered++;
      }
    });

    if (histologyMastered >= 3) badges.push('Histology Hero');
    if (pathologyMastered >= 3) badges.push('Pathology Pro');
    if (anatomyMastered >= 3) badges.push('Anatomy Ace');

    return badges;
  };

  return {
    progress,
    xp,
    streak,
    flashcardQueues,
    vivaHistory,
    getTopicProgress,
    setTopicProgress,
    getMasteryLevel,
    getRevisionDueDate,
    getRevisionDueDays,
    isRevisionDue,
    getTopicsDueForRevision,
    addXp,
    markTopicOpened,
    recordQuizScore,
    markRevisionDone,
    updateFlashcardQueue,
    getFlashcardQueue,
    getBadges,
    saveVivaSession,
  };
}
