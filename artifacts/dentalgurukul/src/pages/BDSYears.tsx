import { useState, useEffect, useCallback } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy,
  Clock, BarChart3, RotateCcw, Flame, Target, BookOpen, GraduationCap,
  FlaskConical, Stethoscope, Microscope, Scissors, Pill, RadioTower,
  Activity, Brain, Dna, Atom, Eye, Heart, Bone,
} from 'lucide-react';
import { bdsMCQBanks, getBdsMCQsByDifficulty, getBdsCounts } from '@/data/bds-subjects-mcq-bank';
import { subjectMCQBanks, getBankMCQsByDifficulty, getMCQCounts } from '@/data/subject-mcq-bank';
import { neetMCQBanks, getNeetMCQsByDifficulty, getNeetCounts } from '@/data/neet-mcq-bank';
import type { BankMCQ, Difficulty } from '@/data/bds-subjects-mcq-bank';
import { useProgress } from '@/hooks/useProgress';

// ────────────────────────────────────────────────────────────────────────────
// Types
// ────────────────────────────────────────────────────────────────────────────

type Phase = 'year-select' | 'subject-select' | 'options' | 'test' | 'results';
type BankSource = 'bds' | 'subject' | 'neet';

interface SubjectDef {
  slug: string;
  source: BankSource;
  label: string;
  icon: React.ElementType;
  color: string;          // tailwind bg+text classes for card
  iconBg: string;
  textbooks?: string;
}

interface YearDef {
  label: string;
  shortLabel: string;
  color: string;
  gradFrom: string;
  subjects: SubjectDef[];
}

// ────────────────────────────────────────────────────────────────────────────
// Year / Subject structure
// ────────────────────────────────────────────────────────────────────────────

const YEARS: YearDef[] = [
  {
    label: '1st BDS',
    shortLabel: '1st',
    color: 'border-sky-200',
    gradFrom: 'from-sky-600 to-blue-700',
    subjects: [
      { slug: 'biochemistry',    source: 'bds',     label: 'Biochemistry',       icon: Dna,          color: 'bg-sky-50 border-sky-200',     iconBg: 'bg-sky-100 text-sky-600',     textbooks: "Harper's Biochemistry, Lippincott's" },
      { slug: 'physiology',      source: 'bds',     label: 'Physiology',          icon: Heart,        color: 'bg-red-50 border-red-200',     iconBg: 'bg-red-100 text-red-600',     textbooks: 'Guyton & Hall, Ganong' },
      { slug: 'anatomy',         source: 'bds',     label: 'Anatomy',             icon: Bone,         color: 'bg-amber-50 border-amber-200', iconBg: 'bg-amber-100 text-amber-600', textbooks: "Gray's / Head & Neck" },
      { slug: 'dental-anatomy',  source: 'subject', label: 'Dental Anatomy',      icon: BookOpen,     color: 'bg-blue-50 border-blue-200',   iconBg: 'bg-blue-100 text-blue-600',   textbooks: 'Wheeler, Brand & Isselhard' },
      { slug: 'oral-histology',  source: 'subject', label: 'Dental Histology',    icon: Microscope,   color: 'bg-violet-50 border-violet-200', iconBg: 'bg-violet-100 text-violet-600', textbooks: 'Ten Cate, Orban' },
    ],
  },
  {
    label: '2nd BDS',
    shortLabel: '2nd',
    color: 'border-emerald-200',
    gradFrom: 'from-emerald-600 to-teal-700',
    subjects: [
      { slug: 'general-pathology',    source: 'bds',     label: 'General Pathology',   icon: Activity,   color: 'bg-rose-50 border-rose-200',     iconBg: 'bg-rose-100 text-rose-600',   textbooks: 'Robbins Pathology 8th ed.' },
      { slug: 'microbiology',         source: 'bds',     label: 'General Microbiology', icon: FlaskConical, color: 'bg-green-50 border-green-200', iconBg: 'bg-green-100 text-green-600', textbooks: 'Gillespie Clinical Bacteriology' },
      { slug: 'conservative-dentistry', source: 'subject', label: 'Preclinical Conservative', icon: Target, color: 'bg-orange-50 border-orange-200', iconBg: 'bg-orange-100 text-orange-600', textbooks: 'Advanced Operative Dentistry, Art & Science' },
      { slug: 'dental-materials',     source: 'subject', label: 'Dental Materials',    icon: Atom,       color: 'bg-indigo-50 border-indigo-200', iconBg: 'bg-indigo-100 text-indigo-600', textbooks: "Craig's, Philips', O'Brien, Biocompatibility" },
    ],
  },
  {
    label: '3rd BDS',
    shortLabel: '3rd',
    color: 'border-orange-200',
    gradFrom: 'from-orange-600 to-red-700',
    subjects: [
      { slug: 'oral-pathology',   source: 'neet',    label: 'Oral Pathology',      icon: Microscope, color: 'bg-rose-50 border-rose-200',   iconBg: 'bg-rose-100 text-rose-600',   textbooks: 'Shafer, Regezi' },
      { slug: 'general-surgery',  source: 'bds',     label: 'General Surgery',     icon: Scissors,   color: 'bg-slate-50 border-slate-200', iconBg: 'bg-slate-100 text-slate-600', textbooks: "Bailey & Love's 25th ed., Surgery Principles" },
      { slug: 'general-medicine', source: 'bds',     label: 'General Medicine',    icon: Pill,       color: 'bg-teal-50 border-teal-200',   iconBg: 'bg-teal-100 text-teal-600',   textbooks: 'Davidson, Kumar & Clark' },
    ],
  },
  {
    label: 'Final BDS',
    shortLabel: 'Final',
    color: 'border-purple-200',
    gradFrom: 'from-purple-600 to-violet-700',
    subjects: [
      { slug: 'oral-medicine',         source: 'neet',    label: 'Oral Medicine',       icon: Stethoscope, color: 'bg-teal-50 border-teal-200',   iconBg: 'bg-teal-100 text-teal-600' },
      { slug: 'oral-radiology',        source: 'bds',     label: 'Oral Radiology',      icon: RadioTower,  color: 'bg-cyan-50 border-cyan-200',   iconBg: 'bg-cyan-100 text-cyan-600',   textbooks: 'White & Pharoah, Whaites' },
      { slug: 'oral-surgery',          source: 'neet',    label: 'Oral & Maxillofacial Surgery', icon: Scissors, color: 'bg-red-50 border-red-200', iconBg: 'bg-red-100 text-red-600' },
      { slug: 'prosthodontics',        source: 'neet',    label: 'Prosthodontics',      icon: Bone,        color: 'bg-amber-50 border-amber-200', iconBg: 'bg-amber-100 text-amber-600' },
      { slug: 'endodontics',           source: 'subject', label: 'Endodontics',         icon: Target,      color: 'bg-orange-50 border-orange-200', iconBg: 'bg-orange-100 text-orange-600' },
      { slug: 'orthodontics',          source: 'neet',    label: 'Orthodontics',        icon: Activity,    color: 'bg-sky-50 border-sky-200',     iconBg: 'bg-sky-100 text-sky-600' },
      { slug: 'periodontology',        source: 'neet',    label: 'Periodontology',      icon: FlaskConical,color: 'bg-green-50 border-green-200', iconBg: 'bg-green-100 text-green-600' },
      { slug: 'paediatric-dentistry',  source: 'neet',    label: 'Paedodontics',        icon: Eye,         color: 'bg-pink-50 border-pink-200',   iconBg: 'bg-pink-100 text-pink-600' },
      { slug: 'public-health-dentistry', source: 'neet',  label: 'Public Health Dentistry', icon: Brain,   color: 'bg-violet-50 border-violet-200', iconBg: 'bg-violet-100 text-violet-600' },
    ],
  },
];

// ────────────────────────────────────────────────────────────────────────────
// Helpers
// ────────────────────────────────────────────────────────────────────────────

const DIFFICULTY_CONFIG: Record<Difficulty | 'all', { label: string; color: string; bg: string; desc: string }> = {
  easy:   { label: 'Easy',   color: 'text-green-600',  bg: 'bg-green-50 border-green-200',   desc: 'Direct recall — basic definitions & facts' },
  medium: { label: 'Medium', color: 'text-amber-600',  bg: 'bg-amber-50 border-amber-200',   desc: 'Conceptual — mechanisms & comparisons' },
  hard:   { label: 'Hard',   color: 'text-red-600',    bg: 'bg-red-50 border-red-200',       desc: 'EXCEPT questions & clinical integration' },
  all:    { label: 'Mixed',  color: 'text-violet-600', bg: 'bg-violet-50 border-violet-200', desc: 'All difficulty levels combined' },
};

const QUESTION_COUNTS = [10, 20, 30];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getMCQs(source: BankSource, slug: string, diff: Difficulty | 'all'): BankMCQ[] {
  if (source === 'bds')     return getBdsMCQsByDifficulty(slug, diff);
  if (source === 'subject') return getBankMCQsByDifficulty(slug, diff);
  if (source === 'neet')    return getNeetMCQsByDifficulty(slug, diff);
  return [];
}

function getCounts(source: BankSource, slug: string) {
  if (source === 'bds')     return getBdsCounts(slug);
  if (source === 'subject') return getMCQCounts(slug);
  if (source === 'neet')    return getNeetCounts(slug);
  return { easy: 0, medium: 0, hard: 0, all: 0 };
}

function getSubjectLabel(source: BankSource, slug: string): string {
  if (source === 'bds') return bdsMCQBanks.find(b => b.slug === slug)?.title ?? slug;
  if (source === 'subject') return subjectMCQBanks.find(b => b.slug === slug)?.title ?? slug;
  if (source === 'neet') return neetMCQBanks.find(b => b.slug === slug)?.title ?? slug;
  return slug;
}

// ────────────────────────────────────────────────────────────────────────────
// Component
// ────────────────────────────────────────────────────────────────────────────

export default function BDSYears() {
  const { addXP } = useProgress();

  const [phase, setPhase]         = useState<Phase>('year-select');
  const [yearIdx, setYearIdx]     = useState<number | null>(null);
  const [subject, setSubject]     = useState<SubjectDef | null>(null);

  // Quiz options
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [qCount, setQCount]         = useState(20);

  // Test state
  const [questions, setQuestions]   = useState<BankMCQ[]>([]);
  const [current, setCurrent]       = useState(0);
  const [selected, setSelected]     = useState<(number | null)[]>([]);
  const [showExp, setShowExp]       = useState(false);
  const [timeLeft, setTimeLeft]     = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  // ── Timer ──
  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timerActive, timeLeft]);

  useEffect(() => {
    if (timerActive && timeLeft === 0 && phase === 'test') handleNext();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, timerActive, phase]);

  // ── Handlers ──
  const startTest = useCallback(() => {
    if (!subject) return;
    const pool = getMCQs(subject.source, subject.slug, difficulty);
    const qs   = shuffle(pool).slice(0, Math.min(qCount, pool.length));
    setQuestions(qs);
    setSelected(new Array(qs.length).fill(null));
    setCurrent(0);
    setShowExp(false);
    setTimeLeft(45);
    setTimerActive(true);
    setPhase('test');
  }, [subject, difficulty, qCount]);

  const handleAnswer = (idx: number) => {
    if (selected[current] !== null) return;
    setSelected(prev => { const n = [...prev]; n[current] = idx; return n; });
    setShowExp(true);
    setTimerActive(false);
  };

  const handleNext = useCallback(() => {
    if (current < questions.length - 1) {
      setCurrent(p => p + 1);
      setShowExp(false);
      setTimeLeft(45);
      setTimerActive(true);
    } else {
      setTimerActive(false);
      const correct = questions.filter((q, i) => selected[i] === q.correctIndex).length;
      const xp = Math.round((correct / questions.length) * 80);
      if (xp > 0) addXp(xp);
      setPhase('results');
    }
  }, [current, questions, selected, addXP]);

  const resetToSubjects = () => {
    setPhase('subject-select');
    setSubject(null);
    setDifficulty('all');
    setQCount(20);
  };

  const resetToYears = () => {
    setPhase('year-select');
    setYearIdx(null);
    setSubject(null);
  };

  // ────────────────────────────────────────────────────────────────────────
  // Phase: Year Select
  // ────────────────────────────────────────────────────────────────────────
  if (phase === 'year-select') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-700 to-violet-800 text-white px-6 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white/20 p-2.5 rounded-xl">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">BDS Year-Wise MCQ</h1>
                <p className="text-purple-200 text-sm">Study by your current BDS year</p>
              </div>
            </div>
          </div>
        </div>

        {/* Year cards */}
        <div className="max-w-2xl mx-auto px-4 py-8 space-y-4">
          {YEARS.map((year, idx) => {
            const totalQ = year.subjects.reduce((sum, s) => {
              const c = getCounts(s.source, s.slug);
              return sum + c.all;
            }, 0);
            return (
              <button
                key={year.label}
                onClick={() => { setYearIdx(idx); setPhase('subject-select'); }}
                className="w-full text-left"
              >
                <Card className={`border-2 ${year.color} hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer`}>
                  <CardContent className="p-5 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${year.gradFrom} flex items-center justify-center`}>
                        <span className="text-white font-bold text-lg">{year.shortLabel}</span>
                      </div>
                      <div>
                        <h2 className="font-bold text-lg text-foreground">{year.label}</h2>
                        <p className="text-sm text-muted-foreground">{year.subjects.length} subjects · {totalQ} questions</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {year.subjects.slice(0, 4).map(s => (
                            <span key={s.slug} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full">{s.label}</span>
                          ))}
                          {year.subjects.length > 4 && (
                            <span className="text-[10px] bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded-full">+{year.subjects.length - 4} more</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
                  </CardContent>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────────────────
  // Phase: Subject Select
  // ────────────────────────────────────────────────────────────────────────
  if (phase === 'subject-select' && yearIdx !== null) {
    const year = YEARS[yearIdx];
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
        {/* Header */}
        <div className={`bg-gradient-to-r ${year.gradFrom} text-white px-6 py-6`}>
          <div className="max-w-2xl mx-auto">
            <button onClick={resetToYears} className="flex items-center gap-1.5 text-white/80 hover:text-white text-sm mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" /> All Years
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2.5 rounded-xl">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold">{year.label}</h1>
                <p className="text-white/70 text-sm">{year.subjects.length} subjects · Choose one to start</p>
              </div>
            </div>
          </div>
        </div>

        {/* Subject cards */}
        <div className="max-w-2xl mx-auto px-4 py-6 grid sm:grid-cols-2 gap-4">
          {year.subjects.map(sub => {
            const counts = getCounts(sub.source, sub.slug);
            const Icon = sub.icon;
            return (
              <button
                key={sub.slug}
                onClick={() => { setSubject(sub); setPhase('options'); }}
                className="text-left"
              >
                <Card className={`border ${sub.color} hover:shadow-md transition-all hover:scale-[1.02] cursor-pointer h-full`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${sub.iconBg}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-sm text-foreground leading-tight">{sub.label}</h3>
                        {sub.textbooks && (
                          <p className="text-[11px] text-muted-foreground mt-0.5 leading-snug line-clamp-2">{sub.textbooks}</p>
                        )}
                        <div className="flex gap-2 mt-2">
                          <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium">{counts.easy}E</span>
                          <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded-full font-medium">{counts.medium}M</span>
                          <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full font-medium">{counts.hard}H</span>
                          <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full font-medium">{counts.all} total</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────────────────
  // Phase: Options
  // ────────────────────────────────────────────────────────────────────────
  if (phase === 'options' && subject) {
    const counts = getCounts(subject.source, subject.slug);
    const year = yearIdx !== null ? YEARS[yearIdx] : null;
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 px-4 py-6">
        <div className="max-w-lg mx-auto">
          <button onClick={() => setPhase('subject-select')} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> {year?.label ?? 'Back'}
          </button>

          <div className="bg-white rounded-2xl border shadow-sm p-6 mb-5">
            <h2 className="text-xl font-bold mb-1">{subject.label}</h2>
            <p className="text-sm text-muted-foreground mb-5">{subject.textbooks ?? getSubjectLabel(subject.source, subject.slug)}</p>

            {/* Difficulty */}
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Difficulty</p>
            <div className="grid grid-cols-2 gap-2 mb-6">
              {(Object.entries(DIFFICULTY_CONFIG) as [Difficulty | 'all', typeof DIFFICULTY_CONFIG[keyof typeof DIFFICULTY_CONFIG]][]).map(([key, cfg]) => {
                const count = key === 'all' ? counts.all : counts[key as Difficulty];
                return (
                  <button
                    key={key}
                    onClick={() => setDifficulty(key)}
                    className={`border rounded-xl p-3 text-left transition-all ${difficulty === key ? cfg.bg + ' border-current ring-2 ring-offset-1 ring-current/30' : 'bg-white hover:bg-gray-50'}`}
                  >
                    <div className={`font-semibold text-sm ${cfg.color}`}>{cfg.label}</div>
                    <div className="text-[11px] text-muted-foreground">{cfg.desc}</div>
                    <div className={`text-xs font-bold mt-1 ${cfg.color}`}>{count} questions</div>
                  </button>
                );
              })}
            </div>

            {/* Count */}
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Number of Questions</p>
            <div className="flex gap-2 mb-6">
              {QUESTION_COUNTS.map(n => (
                <button
                  key={n}
                  onClick={() => setQCount(n)}
                  className={`flex-1 py-2.5 rounded-xl border font-semibold text-sm transition-all ${qCount === n ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-white hover:bg-gray-50'}`}
                >
                  {n}
                </button>
              ))}
            </div>

            <Button onClick={startTest} className="w-full h-12 text-base font-semibold shadow-sm">
              Start Test <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────────────────
  // Phase: Test
  // ────────────────────────────────────────────────────────────────────────
  if (phase === 'test' && questions.length > 0 && subject) {
    const q = questions[current];
    const userSel = selected[current];
    const answered = userSel !== null;
    const correct = answered && userSel === q.correctIndex;
    const pct = Math.round(((current + (answered ? 1 : 0)) / questions.length) * 100);
    const timerPct = (timeLeft / 45) * 100;
    const timerColor = timeLeft > 20 ? 'bg-green-500' : timeLeft > 10 ? 'bg-amber-500' : 'bg-red-500';

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 px-4 py-4">
        <div className="max-w-lg mx-auto">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={resetToSubjects} className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="text-center">
              <p className="text-sm font-semibold text-foreground">{subject.label}</p>
              <p className="text-xs text-muted-foreground">{current + 1} / {questions.length}</p>
            </div>
            <div className="flex items-center gap-1.5 text-sm font-bold text-muted-foreground">
              <Clock className="w-4 h-4" />
              {timeLeft}s
            </div>
          </div>

          {/* Timer bar */}
          <div className="h-1.5 bg-gray-200 rounded-full mb-4 overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-1000 ${timerColor}`} style={{ width: `${timerPct}%` }} />
          </div>

          {/* Progress */}
          <Progress value={pct} className="h-1.5 mb-6" />

          {/* Question card */}
          <Card className="shadow-sm mb-4">
            <CardContent className="p-5">
              <div className="flex items-start gap-2 mb-1">
                <Badge variant="outline" className="text-[10px] shrink-0">{q.topicLabel}</Badge>
                <Badge variant="outline" className={`text-[10px] shrink-0 ${q.difficulty === 'easy' ? 'text-green-600' : q.difficulty === 'medium' ? 'text-amber-600' : 'text-red-600'}`}>
                  {q.difficulty}
                </Badge>
              </div>
              <p className="font-semibold text-base leading-snug mt-3">{q.question}</p>
            </CardContent>
          </Card>

          {/* Options */}
          <div className="space-y-2 mb-4">
            {q.options.map((opt, i) => {
              let cls = 'bg-white border hover:bg-gray-50';
              if (answered) {
                if (i === q.correctIndex) cls = 'bg-green-50 border-green-400 text-green-800';
                else if (i === userSel)   cls = 'bg-red-50 border-red-400 text-red-800';
                else                      cls = 'bg-white border opacity-60';
              }
              return (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={answered}
                  className={`w-full text-left rounded-xl border p-3.5 transition-all font-medium text-sm flex items-start gap-3 ${cls}`}
                >
                  <span className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 text-xs font-bold ${answered && i === q.correctIndex ? 'border-green-500 bg-green-500 text-white' : answered && i === userSel && i !== q.correctIndex ? 'border-red-500 bg-red-500 text-white' : 'border-gray-300'}`}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt}
                </button>
              );
            })}
          </div>

          {/* Feedback */}
          {answered && (
            <div className={`rounded-xl p-4 mb-4 ${correct ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <div className={`flex items-center gap-2 font-semibold text-sm mb-2 ${correct ? 'text-green-700' : 'text-red-700'}`}>
                {correct ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {correct ? 'Correct!' : `Incorrect — Answer: ${q.options[q.correctIndex]}`}
              </div>
              {showExp && <p className="text-xs text-foreground/80 leading-relaxed">{q.explanation}</p>}
              <button onClick={() => setShowExp(v => !v)} className="text-xs text-primary mt-2 underline">
                {showExp ? 'Hide' : 'Show'} explanation
              </button>
            </div>
          )}

          {answered && (
            <Button onClick={handleNext} className="w-full h-12 font-semibold">
              {current < questions.length - 1 ? 'Next Question' : 'Finish Test'}
            </Button>
          )}
        </div>
      </div>
    );
  }

  // ────────────────────────────────────────────────────────────────────────
  // Phase: Results
  // ────────────────────────────────────────────────────────────────────────
  if (phase === 'results' && subject) {
    const correct = questions.filter((q, i) => selected[i] === q.correctIndex).length;
    const total = questions.length;
    const pct = Math.round((correct / total) * 100);
    const xpEarned = Math.round((correct / total) * 80);
    let grade = 'Needs Work';
    let gradeCls = 'text-red-600';
    if (pct >= 90) { grade = 'Excellent!'; gradeCls = 'text-green-600'; }
    else if (pct >= 70) { grade = 'Good'; gradeCls = 'text-emerald-600'; }
    else if (pct >= 50) { grade = 'Average'; gradeCls = 'text-amber-600'; }
    const year = yearIdx !== null ? YEARS[yearIdx] : null;

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50 px-4 py-8">
        <div className="max-w-lg mx-auto space-y-5">
          {/* Score card */}
          <Card className="shadow-md">
            <CardContent className="p-6 text-center">
              <Trophy className="w-12 h-12 text-amber-500 mx-auto mb-3" />
              <h2 className="text-2xl font-bold mb-1">{subject.label}</h2>
              <p className={`text-3xl font-bold ${gradeCls} mb-1`}>{pct}%</p>
              <p className={`text-lg font-semibold ${gradeCls} mb-4`}>{grade}</p>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { icon: CheckCircle2, label: 'Correct', val: correct, cls: 'text-green-600 bg-green-50' },
                  { icon: XCircle,      label: 'Wrong',   val: total - correct, cls: 'text-red-600 bg-red-50' },
                  { icon: Flame,        label: 'XP',      val: `+${xpEarned}`, cls: 'text-amber-600 bg-amber-50' },
                ].map(s => (
                  <div key={s.label} className={`rounded-xl p-3 ${s.cls.split(' ')[1]}`}>
                    <s.icon className={`w-4 h-4 ${s.cls.split(' ')[0]} mx-auto mb-1`} />
                    <div className={`text-lg font-bold ${s.cls.split(' ')[0]}`}>{s.val}</div>
                    <div className="text-xs text-muted-foreground">{s.label}</div>
                  </div>
                ))}
              </div>

              <Progress value={pct} className="h-2 mb-5" />

              <div className="flex gap-3">
                <Button variant="outline" onClick={resetToSubjects} className="flex-1 gap-2">
                  <RotateCcw className="w-4 h-4" /> Retry
                </Button>
                <Button onClick={() => { setPhase('subject-select'); setSubject(null); }} className="flex-1 gap-2">
                  <BarChart3 className="w-4 h-4" /> {year?.label ?? 'Subjects'}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Per-question review */}
          <div className="space-y-3">
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide px-1">Question Review</h3>
            {questions.map((q, i) => {
              const userAns = selected[i];
              const isCorrect = userAns === q.correctIndex;
              return (
                <Card key={q.id} className={`border ${isCorrect ? 'border-green-200' : 'border-red-200'}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start gap-2 mb-2">
                      {isCorrect ? <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" /> : <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />}
                      <p className="text-sm font-medium leading-snug">{q.question}</p>
                    </div>
                    {!isCorrect && (
                      <div className="ml-6 space-y-1">
                        {userAns !== null && <p className="text-xs text-red-600">Your answer: {q.options[userAns]}</p>}
                        <p className="text-xs text-green-700 font-medium">Correct: {q.options[q.correctIndex]}</p>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-2 ml-6 leading-relaxed">{q.explanation}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Link href="/bds-years">
            <Button variant="outline" className="w-full mt-2">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to BDS Years
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return null;
}
