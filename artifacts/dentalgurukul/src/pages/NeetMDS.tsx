import { useState, useEffect, useCallback } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy,
  Clock, BarChart3, RotateCcw, Flame, Target, BookOpen, GraduationCap,
} from 'lucide-react';
import { neetMCQBanks, getNeetMCQsByDifficulty, getNeetCounts } from '@/data/neet-mcq-bank';
import {
  subjectMCQBanks, getBankMCQsByDifficulty, getMCQCounts,
  chapterMCQBanks, getChapterMCQsByDifficulty, getChapterCounts,
  type BankMCQ, type Difficulty, type SubjectBank,
} from '@/data/subject-mcq-bank';
import { useProgress } from '@/hooks/useProgress';

type Phase = 'select-subject' | 'select-options' | 'test' | 'results';
type Mode = 'neet' | 'foundation' | 'chapter';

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

const MODE_CONFIG: Record<Mode, { label: string; emoji: string; desc: string }> = {
  neet:       { label: 'NEET MDS',   emoji: '🎓', desc: '10 subjects (full syllabus)' },
  foundation: { label: 'Foundation', emoji: '🔬', desc: 'All basic science banks' },
  chapter:    { label: 'By Chapter', emoji: '📄', desc: 'DA-DH PDF chapters' },
};

// DA & DH from subjectMCQBanks included in the NEET subject list
const DA_DH_SLUGS = ['dental-anatomy', 'oral-histology'];
const daDhBanks = subjectMCQBanks
  .filter(b => DA_DH_SLUGS.includes(b.slug))
  .map(b => ({
    ...b,
    color: b.slug === 'dental-anatomy' ? 'bg-cyan-50 border-cyan-200' : 'bg-blue-50 border-blue-200',
  }));

// Unified MCQ lookup: searches neetMCQBanks, subjectMCQBanks, chapterMCQBanks
const ALL_BANKS: SubjectBank[] = [...neetMCQBanks, ...subjectMCQBanks, ...chapterMCQBanks];

function allBankCounts(slug: string): Record<Difficulty | 'all', number> {
  const bank = ALL_BANKS.find(b => b.slug === slug);
  if (!bank) return { easy: 0, medium: 0, hard: 0, all: 0 };
  return {
    easy: bank.mcqs.filter(q => q.difficulty === 'easy').length,
    medium: bank.mcqs.filter(q => q.difficulty === 'medium').length,
    hard: bank.mcqs.filter(q => q.difficulty === 'hard').length,
    all: bank.mcqs.length,
  };
}

function allBankMCQs(slug: string, diff: Difficulty | 'all'): BankMCQ[] {
  const bank = ALL_BANKS.find(b => b.slug === slug);
  if (!bank) return [];
  if (diff === 'all') return bank.mcqs;
  return bank.mcqs.filter(q => q.difficulty === diff);
}

export default function NeetMDS() {
  const { addXp } = useProgress();
  const [mode, setMode] = useState<Mode>('neet');
  const [phase, setPhase] = useState<Phase>('select-subject');
  const [selectedBank, setSelectedBank] = useState<SubjectBank | null>(null);
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState(20);
  const [questions, setQuestions] = useState<BankMCQ[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerActive, setTimerActive] = useState(false);

  useEffect(() => {
    if (!timerActive || timeLeft <= 0) return;
    const t = setInterval(() => setTimeLeft(p => p - 1), 1000);
    return () => clearInterval(t);
  }, [timerActive, timeLeft]);

  useEffect(() => {
    if (timerActive && timeLeft === 0 && phase === 'test') {
      handleFinish();
    }
  }, [timeLeft, timerActive, phase]);

  // NEET mode = DA + DH (basic sciences) + 8 clinical NEET subjects
  const activeBanks: SubjectBank[] =
    mode === 'neet' ? [...daDhBanks, ...neetMCQBanks] :
    mode === 'foundation' ? subjectMCQBanks :
    chapterMCQBanks;

  // Unified lookup — works across all modes since we use ALL_BANKS
  const getCountsFn = useCallback((slug: string) =>
    mode === 'chapter' ? getChapterCounts(slug) : allBankCounts(slug),
  [mode]);

  const getMCQsFn = useCallback((slug: string, diff: Difficulty | 'all') =>
    mode === 'chapter' ? getChapterMCQsByDifficulty(slug, diff) : allBankMCQs(slug, diff),
  [mode]);

  const startTest = useCallback(() => {
    if (!selectedBank) return;
    const pool = getMCQsFn(selectedBank.slug, difficulty);
    const picked = shuffle(pool).slice(0, Math.min(questionCount, pool.length));
    setQuestions(picked);
    setAnswers(new Array(picked.length).fill(null));
    setCurrentIndex(0);
    setSelected(null);
    setShowExplanation(false);
    setTimeLeft(picked.length * 60);
    setTimerActive(true);
    setPhase('test');
  }, [selectedBank, difficulty, questionCount, getMCQsFn]);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const newAnswers = [...answers];
    newAnswers[currentIndex] = idx;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(p => p + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    setTimerActive(false);
    const correct = answers.filter((a, i) => a === questions[i]?.correctIndex).length;
    const xp = Math.round((correct / Math.max(questions.length, 1)) * questions.length * 5);
    if (xp > 0) addXp(xp);
    setPhase('results');
  };

  const resetToOptions = () => {
    setPhase('select-options');
    setSelected(null);
    setShowExplanation(false);
    setCurrentIndex(0);
  };

  const resetToSubjects = () => {
    setPhase('select-subject');
    setSelectedBank(null);
  };

  const q = questions[currentIndex];
  const correctCount = answers.filter((a, i) => a === questions[i]?.correctIndex).length;
  const pct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  if (phase === 'select-subject') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6 space-y-5">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-5 text-white shadow-lg">
          <div className="absolute inset-0 opacity-10"
            style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          <div className="relative flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-xl">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">NEET MDS MCQ Prep</h1>
              <p className="text-emerald-200 text-sm">All dental subjects · choose a bank · start practising</p>
            </div>
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-gray-100 rounded-xl">
          {(Object.entries(MODE_CONFIG) as [Mode, typeof MODE_CONFIG[Mode]][]).map(([m, cfg]) => (
            <button
              key={m}
              onClick={() => { setMode(m); setSelectedBank(null); }}
              className={`flex-1 flex flex-col items-center py-2 px-2 rounded-lg text-xs font-semibold transition-all ${mode === m ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <span className="text-base">{cfg.emoji}</span>
              <span className="mt-0.5">{cfg.label}</span>
              <span className={`text-[10px] font-normal ${mode === m ? 'text-muted-foreground' : 'text-gray-400'}`}>{cfg.desc}</span>
            </button>
          ))}
        </div>

        <div className="grid gap-3">
          {activeBanks.map(bank => {
            const counts = getCountsFn(bank.slug);
            return (
              <button
                key={bank.slug}
                onClick={() => { setSelectedBank(bank); setPhase('select-options'); }}
                className={`w-full text-left border rounded-xl p-4 hover:shadow-md transition-all group ${bank.color}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-bold text-sm text-gray-900">{bank.title}</p>
                    </div>
                    <p className="text-xs text-muted-foreground">{bank.subtitle}</p>
                    <div className="flex gap-3 mt-2 text-xs text-muted-foreground">
                      <span className="text-green-600 font-medium">{counts.easy}E</span>
                      <span className="text-amber-600 font-medium">{counts.medium}M</span>
                      <span className="text-red-600 font-medium">{counts.hard}H</span>
                      <span className="text-gray-500">· {counts.all} total</span>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0 ml-2" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (phase === 'select-options' && selectedBank) {
    const counts = getCountsFn(selectedBank.slug);
    const available = counts[difficulty];
    const maxQ = Math.min(available, 30);

    return (
      <div className="max-w-xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <button onClick={resetToSubjects} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <ArrowLeft className="w-5 h-5 text-gray-500" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{selectedBank.title}</h1>
            <p className="text-sm text-muted-foreground">Configure your NEET MDS test</p>
          </div>
        </div>

        <Card>
          <CardContent className="p-5 space-y-5">
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">Difficulty Level</p>
              <div className="grid grid-cols-2 gap-2">
                {(Object.entries(DIFFICULTY_CONFIG) as [Difficulty | 'all', typeof DIFFICULTY_CONFIG['easy']][]).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => setDifficulty(key)}
                    className={`p-3 rounded-lg border text-left transition-all ${difficulty === key ? cfg.bg + ' border-2' : 'border-gray-200 hover:bg-gray-50'}`}
                  >
                    <div className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{cfg.desc}</div>
                    <div className="text-xs font-medium mt-1 text-gray-500">{counts[key]} Qs</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold text-gray-700 mb-3">Number of Questions</p>
              {available === 0 ? (
                <p className="text-sm text-muted-foreground italic">No questions available for this difficulty.</p>
              ) : (
                <div className="flex gap-2 flex-wrap">
                  {QUESTION_COUNTS.filter(n => n <= maxQ).map(n => (
                    <button
                      key={n}
                      onClick={() => setQuestionCount(n)}
                      className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-all ${questionCount === n ? 'bg-primary text-white border-primary' : 'border-gray-200 hover:border-gray-400'}`}
                    >
                      {n}
                    </button>
                  ))}
                  {maxQ > 0 && !QUESTION_COUNTS.includes(maxQ) && (
                    <button
                      onClick={() => setQuestionCount(maxQ)}
                      className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-all ${questionCount === maxQ ? 'bg-primary text-white border-primary' : 'border-gray-200 hover:border-gray-400'}`}
                    >
                      All ({maxQ})
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-3 text-xs text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              <span>Timer: {questionCount} minutes · 1 min per question</span>
            </div>

            <Button
              className="w-full bg-emerald-600 hover:bg-emerald-700"
              onClick={startTest}
              disabled={available === 0}
            >
              Start Test
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (phase === 'test' && q) {
    const progressPct = Math.round(((currentIndex + 1) / questions.length) * 100);
    const timePct = Math.round((timeLeft / (questions.length * 60)) * 100);
    const isTimeWarning = timeLeft < 60;

    return (
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <BookOpen className="w-4 h-4" />
            <span>{currentIndex + 1} / {questions.length}</span>
          </div>
          <div className={`flex items-center gap-1.5 text-sm font-bold tabular-nums ${isTimeWarning ? 'text-red-600' : 'text-gray-700'}`}>
            <Clock className={`w-4 h-4 ${isTimeWarning ? 'animate-pulse' : ''}`} />
            {mins}:{secs.toString().padStart(2, '0')}
          </div>
          <Badge variant="outline" className="text-xs">{q.topicLabel}</Badge>
        </div>

        <Progress value={progressPct} className="h-1.5" />
        <Progress value={timePct} className="h-1 bg-gray-100 [&>*]:bg-emerald-500" />

        <Card>
          <CardContent className="p-5">
            <p className="text-base font-semibold text-gray-900 leading-relaxed mb-5">{q.question}</p>
            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isCorrect = idx === q.correctIndex;
                let cls = 'border border-gray-200 hover:border-gray-400 bg-white hover:bg-gray-50';
                if (selected !== null) {
                  if (isCorrect) cls = 'border-2 border-green-500 bg-green-50';
                  else if (isSelected) cls = 'border-2 border-red-400 bg-red-50';
                  else cls = 'border border-gray-200 bg-gray-50 opacity-60';
                }
                return (
                  <button
                    key={idx}
                    disabled={selected !== null}
                    onClick={() => handleAnswer(idx)}
                    className={`w-full text-left p-3.5 rounded-xl transition-all flex items-start gap-3 ${cls}`}
                  >
                    <span className="font-semibold text-sm text-muted-foreground shrink-0 w-5 mt-0.5">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className="text-sm text-gray-800 leading-relaxed">{opt}</span>
                    {selected !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 ml-auto mt-0.5" />}
                    {selected !== null && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-400 shrink-0 ml-auto mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className="mt-4 space-y-3">
                <button
                  onClick={() => setShowExplanation(e => !e)}
                  className="text-sm text-primary font-medium hover:underline"
                >
                  {showExplanation ? 'Hide' : 'Show'} explanation
                </button>
                {showExplanation && (
                  <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-900 leading-relaxed">
                    {q.explanation}
                  </div>
                )}
                <Button
                  onClick={handleNext}
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                >
                  {currentIndex < questions.length - 1 ? 'Next Question' : 'See Results'}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    );
  }

  if (phase === 'results') {
    const topicMap: Record<string, { total: number; correct: number }> = {};
    questions.forEach((q, i) => {
      if (!topicMap[q.topicLabel]) topicMap[q.topicLabel] = { total: 0, correct: 0 };
      topicMap[q.topicLabel].total++;
      if (answers[i] === q.correctIndex) topicMap[q.topicLabel].correct++;
    });

    const grade = pct >= 80 ? { label: 'Excellent!', color: 'text-green-600', icon: Trophy } :
                  pct >= 60 ? { label: 'Good', color: 'text-blue-600', icon: Target } :
                  pct >= 40 ? { label: 'Keep Practising', color: 'text-amber-600', icon: Flame } :
                               { label: 'Needs Work', color: 'text-red-600', icon: BarChart3 };

    return (
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
        <div className="text-center space-y-2">
          <grade.icon className={`w-12 h-12 mx-auto ${grade.color}`} />
          <h1 className="text-2xl font-bold text-gray-900">{grade.label}</h1>
          <p className="text-muted-foreground text-sm">{selectedBank?.title} · NEET MDS Prep</p>
        </div>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-4xl font-bold text-gray-900">{pct}%</span>
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{correctCount}/{questions.length}</div>
                <div className="text-xs text-muted-foreground">correct answers</div>
              </div>
            </div>
            <Progress value={pct} className="h-3" />
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-semibold text-gray-700 mb-3">Topic Breakdown</p>
            <div className="space-y-3">
              {Object.entries(topicMap).map(([topic, data]) => (
                <div key={topic}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{topic}</span>
                    <span className={`font-bold ${data.correct / data.total >= 0.8 ? 'text-green-600' : data.correct / data.total >= 0.6 ? 'text-amber-600' : 'text-red-600'}`}>
                      {data.correct}/{data.total}
                    </span>
                  </div>
                  <Progress value={Math.round((data.correct / data.total) * 100)} className="h-1.5" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button variant="outline" onClick={resetToOptions} className="flex-1 gap-2">
            <RotateCcw className="w-4 h-4" /> Retry
          </Button>
          <Button onClick={resetToSubjects} className="flex-1 gap-2 bg-emerald-600 hover:bg-emerald-700">
            New Subject
          </Button>
        </div>

        <Link href="/neet-mds">
          <button className="w-full text-center text-sm text-primary font-medium hover:underline">
            ← Back to NEET MDS
          </button>
        </Link>
      </div>
    );
  }

  return null;
}
