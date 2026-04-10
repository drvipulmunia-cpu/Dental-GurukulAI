import { useState, useEffect, useCallback, useMemo } from "react";
import { useLocation } from "wouter";
import { subjectsData } from "@/data/subjects";
import { useProgress } from "@/hooks/useProgress";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, ChevronRight, Timer, Shuffle, Home } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const QUESTION_TIME_LIMIT = 45;
const MAX_QUESTIONS = 20;

interface MixedQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topicTitle: string;
  subjectTitle: string;
}

function buildMixedPool(progress: Record<string, { attempts?: number; completed?: boolean }>): MixedQuestion[] {
  const pool: MixedQuestion[] = [];

  subjectsData.forEach(sub => {
    sub.units.forEach(u => {
      u.topics.forEach(t => {
        const p = progress[t.slug];
        const hasAttempted = p && (p.attempts || 0) > 0;
        const qs = hasAttempted ? t.postTestQuestions : t.preTestQuestions;
        qs.forEach(q => {
          pool.push({
            question: q.question,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            topicTitle: t.title,
            subjectTitle: sub.title,
          });
        });
      });
    });
  });

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  return pool.slice(0, MAX_QUESTIONS);
}

export default function MixedQuiz() {
  const [, setLocation] = useLocation();
  const { progress, addXp } = useProgress();

  const questions = useMemo(() => buildMixedPool(progress), [progress]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);
  const [timedOut, setTimedOut] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(false);
  const [answerRecord, setAnswerRecord] = useState<{ correct: boolean; timedOut: boolean }[]>([]);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center p-8">
          <Shuffle className="w-12 h-12 mx-auto mb-4 text-violet-400" />
          <h2 className="text-xl font-bold mb-2">No Questions Yet</h2>
          <p className="text-muted-foreground mb-6">Start studying topics to unlock the Mixed Bag quiz. Complete pre-tests on at least a few topics first.</p>
          <Button onClick={() => setLocation('/subjects')}>Browse Subjects</Button>
        </Card>
      </div>
    );
  }

  const currentQ = questions[currentIndex];

  const handleTimeUp = useCallback(() => {
    if (!isAnswered) {
      setIsAnswered(true);
      setSelectedOption(null);
      setTimedOut(true);
      setAnswerRecord(prev => [...prev, { correct: false, timedOut: true }]);
    }
  }, [isAnswered]);

  useEffect(() => {
    setTimeLeft(QUESTION_TIME_LIMIT);
    setTimedOut(false);
  }, [currentIndex]);

  useEffect(() => {
    if (isAnswered || isFinished) return;
    if (timeLeft <= 0) { handleTimeUp(); return; }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, isFinished, handleTimeUp]);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    setTimedOut(false);
    const correct = idx === currentQ.correctIndex;
    if (correct) setScore(prev => prev + 1);
    setAnswerRecord(prev => [...prev, { correct, timedOut: false }]);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      if (!xpAwarded) {
        const xpEarned = score * 10;
        addXp(xpEarned);
        setXpAwarded(true);
      }
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const pct = Math.round((score / questions.length) * 100);
    const subjectBreakdown = subjectsData.map(sub => {
      const subQs = questions.map((q, i) => ({ ...q, answerIdx: i })).filter(q => q.subjectTitle === sub.title);
      const subCorrect = subQs.filter(q => answerRecord[q.answerIdx]?.correct).length;
      return { title: sub.title, correct: subCorrect, total: subQs.length };
    }).filter(s => s.total > 0);

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
            <div className="mx-auto w-24 h-24 rounded-full bg-violet-100 flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-violet-700">{pct}%</span>
            </div>
            <h2 className="text-2xl font-bold text-center mb-1">Mixed Bag Complete!</h2>
            <p className="text-muted-foreground text-center mb-6">{score} of {questions.length} correct · +{score * 10} XP earned</p>

            {subjectBreakdown.length > 0 && (
              <div className="space-y-3 mb-6">
                <p className="text-sm font-semibold text-muted-foreground">Score by Subject</p>
                {subjectBreakdown.map(s => (
                  <div key={s.title}>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{s.title}</span>
                      <span className="font-medium">{s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0}%</span>
                    </div>
                    <Progress value={s.total > 0 ? (s.correct / s.total) * 100 : 0} className="h-2" />
                  </div>
                ))}
              </div>
            )}

            <div className="space-y-3">
              <Button className="w-full" onClick={() => setLocation('/quiz/mixed')}>
                <Shuffle className="w-4 h-4 mr-2" /> New Mixed Quiz
              </Button>
              <Button variant="outline" className="w-full" onClick={() => setLocation('/home')}>
                <Home className="w-4 h-4 mr-2" /> Back to Home
              </Button>
            </div>
          </motion.div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-2xl">
        <div className="flex items-center justify-between mb-4">
          <Button variant="ghost" onClick={() => setLocation('/tests')}>Quit</Button>
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-0.5">
              <Shuffle className="w-3 h-3 text-violet-500" />
              <span className="text-violet-700 font-medium">Mixed Bag</span>
            </div>
            <span className="text-sm font-semibold">Q {currentIndex + 1} / {questions.length}</span>
          </div>
          <div className={cn(
            "flex items-center gap-1.5 font-bold tabular-nums px-3 py-1.5 rounded-full text-sm",
            isAnswered ? "bg-gray-100 text-muted-foreground" :
            timeLeft <= 10 ? "bg-red-100 text-red-700 animate-pulse" : "bg-amber-50 text-amber-700"
          )}>
            <Timer className="w-4 h-4" /> {timeLeft}s
          </div>
        </div>

        <Progress value={((currentIndex) / questions.length) * 100} className="mb-2" />
        <div className="flex gap-1 mb-6">
          {answerRecord.map((a, i) => (
            <div key={i} className={cn("h-1.5 flex-1 rounded-full", a.correct ? 'bg-green-500' : 'bg-red-400')} />
          ))}
          {Array.from({ length: questions.length - answerRecord.length }).map((_, i) => (
            <div key={`empty-${i}`} className="h-1.5 flex-1 rounded-full bg-gray-200" />
          ))}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <Badge variant="secondary" className="text-xs">{currentQ.subjectTitle}</Badge>
          <span className="text-xs text-muted-foreground">{currentQ.topicTitle}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="border-border shadow-sm mb-6">
              <CardContent className="p-6 md:p-8">
                <h2 className="text-xl md:text-2xl font-bold mb-8 leading-snug">{currentQ.question}</h2>
                <div className="space-y-3">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    let btnClass = "border-border hover:bg-gray-50";
                    let icon = null;

                    if (isAnswered) {
                      if (isCorrect) { btnClass = "border-green-500 bg-green-50/50 text-green-900"; icon = <CheckCircle2 className="w-5 h-5 text-green-500" />; }
                      else if (isSelected) { btnClass = "border-red-500 bg-red-50/50 text-red-900"; icon = <XCircle className="w-5 h-5 text-red-500" />; }
                      else { btnClass = "border-border opacity-50"; }
                    } else if (isSelected) {
                      btnClass = "border-primary bg-primary/5 text-primary";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        disabled={isAnswered}
                        className={cn("w-full p-4 rounded-xl border-2 text-left font-medium transition-all flex items-center justify-between", btnClass)}
                      >
                        <span>{opt}</span>
                        {icon}
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </AnimatePresence>

        {isAnswered && (
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="space-y-4">
            <div className={cn(
              "p-5 rounded-2xl border",
              timedOut || selectedOption !== currentQ.correctIndex
                ? "bg-red-50 border-red-200 text-red-900"
                : "bg-green-50 border-green-200 text-green-900"
            )}>
              <h3 className="font-bold mb-2">
                {timedOut ? "Time's Up!" : selectedOption === currentQ.correctIndex ? "Correct!" : "Incorrect"}
              </h3>
              {(timedOut || selectedOption !== currentQ.correctIndex) && (
                <p className="text-sm mb-2 font-medium">Answer: <span className="underline">{currentQ.options[currentQ.correctIndex]}</span></p>
              )}
              <p className="text-sm opacity-90">{currentQ.explanation}</p>
            </div>

            <Button size="lg" className="w-full h-14 text-lg" onClick={handleNext}>
              {currentIndex < questions.length - 1 ? "Next Question" : "See Results"} <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
