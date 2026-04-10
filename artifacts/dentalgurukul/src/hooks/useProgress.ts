import { useState, useEffect } from 'react';

type MasteryLevel = 'weak' | 'developing' | 'good' | 'mastered';

export interface TopicProgress {
  preScore: number | null;
  postScore: number | null;
  masteryLevel: MasteryLevel | null;
  completed: boolean;
  lastOpenedAt: string | null;
  revisedAt: string | null;
  attempts: number;
}

export interface ProgressData {
  [topicSlug: string]: TopicProgress;
}

const DEFAULT_TOPIC_PROGRESS: TopicProgress = {
  preScore: null,
  postScore: null,
  masteryLevel: null,
  completed: false,
  lastOpenedAt: null,
  revisedAt: null,
  attempts: 0,
};

export function useProgress() {
  const [progress, setProgressState] = useState<ProgressData>({});
  const [xp, setXpState] = useState(0);
  const [streak, setStreakState] = useState(0);
  const [lastActiveDate, setLastActiveDate] = useState<string | null>(null);

  useEffect(() => {
    try {
      const storedProgress = localStorage.getItem('dg_progress');
      if (storedProgress) setProgressState(JSON.parse(storedProgress));

      const storedXp = localStorage.getItem('dg_xp');
      if (storedXp) setXpState(parseInt(storedXp, 10));

      const storedStreak = localStorage.getItem('dg_streak');
      if (storedStreak) setStreakState(parseInt(storedStreak, 10));

      const storedLastActive = localStorage.getItem('dg_last_active');
      if (storedLastActive) setLastActiveDate(storedLastActive);

      // Check streak logic on load
      if (storedLastActive) {
        const today = new Date().toISOString().split('T')[0];
        const last = new Date(storedLastActive);
        const diff = (new Date().getTime() - last.getTime()) / (1000 * 3600 * 24);
        if (diff > 1 && today !== storedLastActive) {
          // Reset streak if more than 1 day has passed
          setStreakState(0);
          localStorage.setItem('dg_streak', '0');
        } else if (diff <= 1 && today !== storedLastActive) {
          const newStreak = (parseInt(storedStreak || '0', 10)) + 1;
          setStreakState(newStreak);
          localStorage.setItem('dg_streak', newStreak.toString());
          localStorage.setItem('dg_last_active', today);
        }
      } else {
        const today = new Date().toISOString().split('T')[0];
        setLastActiveDate(today);
        setStreakState(1);
        localStorage.setItem('dg_last_active', today);
        localStorage.setItem('dg_streak', '1');
      }

    } catch (e) {
      console.error('Failed to load progress from local storage', e);
    }
  }, []);

  const saveProgress = (newProgress: ProgressData) => {
    setProgressState(newProgress);
    localStorage.setItem('dg_progress', JSON.stringify(newProgress));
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

  const getRevisionDueDate = (score: number): Date => {
    const date = new Date();
    if (score < 40) date.setDate(date.getDate() + 1);
    else if (score < 60) date.setDate(date.getDate() + 3);
    else if (score < 80) date.setDate(date.getDate() + 7);
    else date.setDate(date.getDate() + 15);
    return date;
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
      
      addXp(50);
      if (updates.masteryLevel === 'mastered' && prevMastery !== 'mastered') {
        addXp(100); // Bonus for mastery
      }
    }
    
    setTopicProgress(topicSlug, updates);
  };

  const getBadges = (): string[] => {
    const badges: string[] = [];
    if (streak >= 3) badges.push('Streak Master');
    if (streak >= 7) badges.push('Revision Champion');
    
    let histologyMastered = 0;
    let pathologyMastered = 0;
    
    Object.keys(progress).forEach(k => {
      if (progress[k].masteryLevel === 'mastered') {
        if (k.includes('histology')) histologyMastered++;
        if (k.includes('pathology')) pathologyMastered++;
      }
    });
    
    if (histologyMastered >= 3) badges.push('Histology Hero');
    if (pathologyMastered >= 3) badges.push('Pathology Pro');
    
    return badges;
  };

  return {
    progress,
    xp,
    streak,
    getTopicProgress,
    setTopicProgress,
    getMasteryLevel,
    getRevisionDueDate,
    addXp,
    markTopicOpened,
    recordQuizScore,
    getBadges,
  };
}
