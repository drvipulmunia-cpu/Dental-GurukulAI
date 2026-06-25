import { useState, useEffect, useCallback } from 'react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  ArrowLeft, CheckCircle2, XCircle, ChevronRight, Trophy,
  Clock, BarChart3, RotateCcw, Flame, Target, BookOpen,
} from 'lucide-react';
import {
  subjectMCQBanks, getBankMCQsByDifficulty, getMCQCounts,
  chapterMCQBanks, getChapterMCQsByDifficulty, getChapterCounts,
  type BankMCQ, type Difficulty, type SubjectBank,
} from '@/data/subject-mcq-bank';
import { useProgress } from '@/hooks/useProgress';

type Phase = 'select-subject' | 'select-options' | 'test' | 'results';
type Mode = 'subject' | 'chapter';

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

export default function SubjectTest() {
  const { addXp } = useProgress();
  const [mode, setMode] = useState<Mode>('subject');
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

  const activeBanks = mode === 'subject' ? subjectMCQBanks : chapterMCQBanks;
  const getCountsFn = mode === 'subject' ? getMCQCounts : getChapterCounts;
  const getMCQsFn = mode === 'subject' ? getBankMCQsByDifficulty : getChapterMCQsByDifficulty;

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
    const xp = Math.round((correct / questions.length) * questions.length * 5);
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
        <div className="flex items-center gap-3">
          <Link href="/home">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft className="w-5 h-5 text-gray-500" />
            </button>
          </Link>
          <div>
            <h1 className="text-xl font-bold text-gray-900">MCQ Test</h1>
            <p className="text-sm text-muted-foreground">Pick a bank, choose difficulty, start testing</p>
          </div>
        </div>

        <div className="flex gap-1 p-1 bg-gray-100 rounded-xl w-fit">
          {(['subject', 'chapter'] as const).map(m => (
            <button
              key={m}
              onClick={() => { setMode(m); setSelectedBank(null); }}
              className={`px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${mode === m ? 'bg-white shadow text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {m === 'subject' ? '📚 By Subject' : '📄 By Chapter (DA-DH)'}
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
                className="text-left w-full"
              >
                <Card className="hover:shadow-md transition-all border hover:border-primary/30 cursor-pointer group">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`inline-block w-3 h-3 rounded-full bg-gradient-to-br ${bank.color}`} />
                          <h2 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">{bank.title}</h2>
                        </div>
                        <p className="text-xs text-muted-foreground mb-3">{bank.subtitle}</p>
                        <div className="flex gap-2 flex-wrap">
                          <Badge variant="secondary" className="bg-green-50 text-green-700 border-green-200 text-xs">{counts.easy} Easy</Badge>
                          <Badge variant="secondary" className="bg-amber-50 text-amber-700 border-amber-200 text-xs">{counts.medium} Medium</Badge>
                          <Badge variant="secondary" className="bg-red-50 text-red-700 border-red-200 text-xs">{counts.hard} Hard</Badge>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="text-2xl font-bold text-gray-900">{counts.all}</div>
                        <div className="text-xs text-muted-foreground">Questions</div>
                        <ChevronRight className="w-4 h-4 text-muted-foreground mt-2 ml-auto group-hover:text-primary transition-colors" />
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
            <p className="text-sm text-muted-foreground">Configure your test</p>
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
                      className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-all ${questionCount === n ? 'bg-primary text-white border-primary' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                      {n}
                    </button>
                  ))}
                  {maxQ > 0 && (
                    <button
                      onClick={() => setQuestionCount(maxQ)}
                      className={`px-4 py-2 rounded-lg border text-sm font-semibold transition-all ${questionCount === maxQ && !QUESTION_COUNTS.includes(maxQ) ? 'bg-primary text-white border-primary' : 'border-gray-200 hover:bg-gray-50'}`}
                    >
                      All ({maxQ})
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="bg-gray-50 rounded-lg p-3 text-sm text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 shrink-0" />
              <span>~{Math.min(questionCount, available)} questions · {Math.min(questionCount, available)} min timer · XP on completion</span>
            </div>
          </CardContent>
        </Card>

        <Button
          onClick={startTest}
          disabled={available === 0}
          className="w-full h-12 text-base font-semibold"
        >
          Start Test <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>
    );
  }

  if (phase === 'test' && q) {
    const progress = ((currentIndex + (selected !== null ? 1 : 0)) / questions.length) * 100;
    const isCorrect = selected === q.correctIndex;

    return (
      <div className="max-w-xl mx-auto px-4 py-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={() => { setTimerActive(false); resetToOptions(); }} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
              <ArrowLeft className="w-4 h-4 text-gray-500" />
            </button>
            <span className="text-sm font-medium text-gray-600">{currentIndex + 1} / {questions.length}</span>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold ${timeLeft < 60 ? 'bg-red-50 text-red-600' : 'bg-gray-100 text-gray-700'}`}>
            <Clock className="w-3.5 h-3.5" />
            {mins}:{secs.toString().padStart(2, '0')}
          </div>
        </div>

        <Progress value={progress} className="h-1.5" />

        <Card>
          <CardContent className="p-5 space-y-4">
            <div className="flex items-start gap-2">
              <Badge variant="secondary" className={`text-xs shrink-0 ${DIFFICULTY_CONFIG[q.difficulty].color} ${DIFFICULTY_CONFIG[q.difficulty].bg}`}>
                {DIFFICULTY_CONFIG[q.difficulty].label}
              </Badge>
              <span className="text-xs text-muted-foreground">{q.topicLabel}</span>
            </div>

            <p className="text-base font-medium text-gray-900 leading-relaxed">{q.question}</p>

            <div className="space-y-2">
              {q.options.map((opt, i) => {
                let cls = 'border-gray-200 hover:bg-gray-50 hover:border-gray-300';
                if (selected !== null) {
                  if (i === q.correctIndex) cls = 'border-green-400 bg-green-50';
                  else if (i === selected && i !== q.correctIndex) cls = 'border-red-400 bg-red-50';
                  else cls = 'border-gray-200 opacity-60';
                }
                return (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={selected !== null}
                    className={`w-full text-left p-3.5 rounded-lg border transition-all text-sm ${cls} ${selected === null ? 'cursor-pointer' : 'cursor-default'}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <span className={`shrink-0 w-5 h-5 rounded-full border text-xs flex items-center justify-center font-semibold ${
                        selected !== null && i === q.correctIndex ? 'border-green-500 bg-green-500 text-white' :
                        selected !== null && i === selected && i !== q.correctIndex ? 'border-red-500 bg-red-500 text-white' :
                        'border-gray-300 text-gray-500'
                      }`}>
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="leading-snug">{opt}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {selected !== null && (
              <div className={`rounded-lg p-3 text-sm border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-center gap-1.5 font-semibold mb-1">
                  {isCorrect
                    ? <><CheckCircle2 className="w-4 h-4 text-green-600" /><span className="text-green-700">Correct!</span></>
                    : <><XCircle className="w-4 h-4 text-red-500" /><span className="text-red-700">Incorrect</span></>
                  }
                  <button
                    onClick={() => setShowExplanation(p => !p)}
                    className="ml-auto text-xs text-primary font-medium hover:underline"
                  >
                    {showExplanation ? 'Hide' : 'Explanation'}
                  </button>
                </div>
                {showExplanation && (
                  <p className="text-gray-700 leading-relaxed">{q.explanation}</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        <div className="flex justify-between items-center">
          <div className="flex gap-1">
            {answers.slice(0, Math.min(currentIndex + 1, 20)).map((a, i) => (
              <div key={i} className={`w-2 h-2 rounded-full ${a === null ? 'bg-gray-300' : a === questions[i]?.correctIndex ? 'bg-green-500' : 'bg-red-400'}`} />
            ))}
          </div>
          <div className="flex gap-2">
            {selected !== null && (
              <Button onClick={handleNext} size="sm">
                {currentIndex < questions.length - 1 ? 'Next →' : 'Finish'}
              </Button>
            )}
            {selected === null && currentIndex < questions.length - 1 && (
              <Button variant="ghost" size="sm" onClick={handleNext} className="text-muted-foreground">
                Skip
              </Button>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const byTopic: Record<string, { correct: number; total: number }> = {};
    answers.forEach((a, i) => {
      const q = questions[i];
      if (!q) return;
      if (!byTopic[q.topicLabel]) byTopic[q.topicLabel] = { correct: 0, total: 0 };
      byTopic[q.topicLabel].total++;
      if (a === q.correctIndex) byTopic[q.topicLabel].correct++;
    });

    const incorrect = questions.filter((q, i) => answers[i] !== q.correctIndex);

    return (
      <div className="max-w-xl mx-auto px-4 py-6 space-y-5">
        <div className="text-center space-y-1">
          <div className="text-5xl font-black text-gray-900">{pct}%</div>
          <div className="text-muted-foreground">{correctCount} / {questions.length} correct</div>
          {pct >= 80 ? (
            <div className="flex items-center justify-center gap-1.5 text-amber-600 font-semibold mt-1">
              <Trophy className="w-5 h-5" /> Excellent performance!
            </div>
          ) : pct >= 60 ? (
            <div className="flex items-center justify-center gap-1.5 text-blue-600 font-semibold mt-1">
              <Target className="w-5 h-5" /> Good work — keep revising
            </div>
          ) : (
            <div className="flex items-center justify-center gap-1.5 text-rose-600 font-semibold mt-1">
              <Flame className="w-5 h-5" /> Needs more revision
            </div>
          )}
        </div>

        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
              <BarChart3 className="w-4 h-4" /> Performance by Topic
            </p>
            <div className="space-y-2.5">
              {Object.entries(byTopic).sort((a, b) => b[1].correct / b[1].total - a[1].correct / a[1].total).map(([topic, { correct, total }]) => {
                const p = Math.round((correct / total) * 100);
                return (
                  <div key={topic}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-gray-600 font-medium">{topic}</span>
                      <span className={p >= 70 ? 'text-green-600 font-semibold' : p >= 50 ? 'text-amber-600 font-semibold' : 'text-red-500 font-semibold'}>{correct}/{total} ({p}%)</span>
                    </div>
                    <Progress value={p} className="h-1.5" />
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {incorrect.length > 0 && (
          <Card>
            <CardContent className="p-5">
              <p className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-red-500" /> Review Incorrect ({incorrect.length})
              </p>
              <div className="space-y-3 max-h-72 overflow-y-auto">
                {incorrect.map((q, i) => (
                  <div key={q.id} className="border rounded-lg p-3 text-sm space-y-1.5">
                    <p className="font-medium text-gray-900 leading-snug">{i + 1}. {q.question}</p>
                    <p className="text-green-700 text-xs">✓ {q.options[q.correctIndex]}</p>
                    <p className="text-gray-500 text-xs leading-relaxed">{q.explanation}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="flex gap-3">
          <Button onClick={resetToOptions} variant="outline" className="flex-1 gap-2">
            <RotateCcw className="w-4 h-4" /> Retry
          </Button>
          <Button onClick={resetToSubjects} className="flex-1 gap-2">
            <BookOpen className="w-4 h-4" /> New Subject
          </Button>
        </div>
      </div>
    );
  }

  return null;
}
