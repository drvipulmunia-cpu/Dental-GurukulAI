import { useState, useRef, useEffect } from "react";
import { Link } from "wouter";
import { useProgress } from "@/hooks/useProgress";
import { useUser } from "@/context/UserContext";
import { subjectsData } from "@/data/subjects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Mic,
  Send,
  Trophy,
  CheckCircle2,
  XCircle,
  AlertCircle,
  ArrowRight,
  RotateCcw,
  ChevronLeft,
  BookOpen,
  Zap,
  Target,
  Sparkles,
  X,
} from "lucide-react";

type Phase = "setup" | "loading" | "active" | "evaluating" | "reviewing" | "complete";

interface QARecord {
  question: string;
  answer: string;
  evaluation: "correct" | "partial" | "incorrect";
  feedback: string;
  keyPoint: string;
  score: number;
}

const QUESTION_COUNTS = [5, 7, 10];

const EVALUATION_CONFIG = {
  correct: {
    icon: CheckCircle2,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "border-green-200",
    label: "Correct",
    scoreLabel: "Full marks",
  },
  partial: {
    icon: AlertCircle,
    color: "text-amber-600",
    bg: "bg-amber-50",
    border: "border-amber-200",
    label: "Partial",
    scoreLabel: "Half marks",
  },
  incorrect: {
    icon: XCircle,
    color: "text-red-500",
    bg: "bg-red-50",
    border: "border-red-200",
    label: "Incorrect",
    scoreLabel: "No marks",
  },
};

async function callVivaApi(endpoint: string, body: object): Promise<unknown> {
  const base = (import.meta.env.BASE_URL ?? "/").replace(/\/$/, "");
  const res = await fetch(`${base}/api/ai/${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export default function VivaSession() {
  const { addXp, xp, saveVivaSession } = useProgress();
  const { user } = useUser();

  const searchParams = new URLSearchParams(window.location.search);
  const initialTopic = searchParams.get("topic") ?? "";
  const initialSubject = searchParams.get("subject") ?? "";
  const initialQuestions = Number(searchParams.get("questions")) || 5;
  const autostart = searchParams.get("autostart") === "true";

  const LAST_VIVA_TOPIC_KEY = "lastVivaTopic";
  const savedTopic = !initialTopic ? (localStorage.getItem(LAST_VIVA_TOPIC_KEY) ?? "") : "";
  const preFillTopic = initialTopic || savedTopic;
  const preFillFrom: "query" | "local" | "" = initialTopic ? "query" : savedTopic ? "local" : "";

  const [phase, setPhase] = useState<Phase>(
    autostart && (initialTopic || savedTopic) ? "loading" : "setup"
  );
  const [preFillDismissed, setPreFillDismissed] = useState(false);
  const [topic, setTopic] = useState(preFillTopic);
  const [subject, setSubject] = useState(initialSubject);
  const [totalQuestions, setTotalQuestions] = useState(initialQuestions);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [questionNumber, setQuestionNumber] = useState(0);
  const [records, setRecords] = useState<QARecord[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [xpAwarded, setXpAwarded] = useState(0);
  const [startError, setStartError] = useState<string | null>(null);

  const answerRef = useRef<HTMLTextAreaElement>(null);

  const allTopics = subjectsData.flatMap((s) =>
    s.units.flatMap((u) =>
      u.topics.map((t) => ({ label: t.title, value: t.title, subject: s.title }))
    )
  );

  const startSession = async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setStartError(null);
    try {
      const data = (await callVivaApi("viva-start", {
        topic: topic.trim(),
        subject: subject || undefined,
        questionCount: totalQuestions,
      })) as { question: string };
      setCurrentQuestion(data.question);
      setQuestionNumber(1);
      setPhase("active");
    } catch {
      setPhase("setup");
      setStartError("Couldn't connect to the AI examiner. Check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async () => {
    const trimmedAnswer = currentAnswer.trim();
    if (!trimmedAnswer || isLoading) return;
    setIsLoading(true);
    setPhase("evaluating");

    try {
      const evalData = (await callVivaApi("viva-evaluate", {
        question: currentQuestion,
        studentAnswer: trimmedAnswer,
        topic: topic.trim(),
        subject: subject || undefined,
      })) as { evaluation: "correct" | "partial" | "incorrect"; feedback: string; keyPoint: string; score: number };

      const record: QARecord = {
        question: currentQuestion,
        answer: trimmedAnswer,
        evaluation: evalData.evaluation,
        feedback: evalData.feedback,
        keyPoint: evalData.keyPoint,
        score: evalData.score,
      };
      setRecords((prev) => [...prev, record]);
      setCurrentAnswer("");
      setPhase("reviewing");
    } catch {
      setPhase("active");
      alert("Failed to evaluate answer. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const nextQuestion = async () => {
    const isLast = questionNumber >= totalQuestions;
    if (isLast) {
      finishSession();
      return;
    }

    setIsLoading(true);
    const nextNum = questionNumber + 1;
    try {
      const data = (await callVivaApi("viva-next", {
        topic: topic.trim(),
        subject: subject || undefined,
        questionNumber: nextNum,
        totalQuestions,
        previousQuestions: records.map((r) => r.question),
      })) as { question: string };
      setCurrentQuestion(data.question);
      setQuestionNumber(nextNum);
      setPhase("active");
    } catch {
      alert("Failed to load next question. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const finishSession = () => {
    const totalScore = records.reduce((sum, r) => sum + r.score, 0);
    const maxScore = totalQuestions;
    const accuracy = Math.round((totalScore / maxScore) * 100);

    let xpEarned = 0;
    if (accuracy >= 80) xpEarned = 150;
    else if (accuracy >= 60) xpEarned = 100;
    else if (accuracy >= 40) xpEarned = 60;
    else xpEarned = 30;

    addXp(xpEarned);
    setXpAwarded(xpEarned);

    saveVivaSession({
      topic: topic.trim(),
      subject: subject || "",
      accuracy,
      totalScore,
      totalQuestions,
      xpEarned,
      records,
    });

    if (topic.trim()) {
      localStorage.setItem(LAST_VIVA_TOPIC_KEY, topic.trim());
    }

    setPhase("complete");
  };

  const resetSession = () => {
    setPhase("setup");
    setTopic("");
    setSubject("");
    setCurrentAnswer("");
    setCurrentQuestion("");
    setQuestionNumber(0);
    setRecords([]);
    setXpAwarded(0);
  };

  useEffect(() => {
    if (phase === "active" && answerRef.current) {
      setTimeout(() => answerRef.current?.focus(), 100);
    }
  }, [phase, questionNumber]);

  useEffect(() => {
    if (autostart && topic.trim()) {
      startSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalScore = records.reduce((sum, r) => sum + r.score, 0);
  const accuracy = records.length > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <Link href="/tests">
            <button className="text-muted-foreground hover:text-foreground transition-colors p-1 rounded-lg hover:bg-gray-100">
              <ChevronLeft className="w-5 h-5" />
            </button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Viva Session</h1>
            <p className="text-sm text-muted-foreground">AI oral examiner — answer questions out loud or in text</p>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {phase === "loading" && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="flex flex-col items-center justify-center py-24 gap-6"
            >
              <div className="bg-gradient-to-br from-violet-600 to-purple-700 p-5 rounded-2xl shadow-lg">
                <Sparkles className="w-10 h-10 text-white animate-spin" />
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-semibold text-foreground">Preparing your viva…</p>
                <p className="text-sm text-muted-foreground">
                  Your AI examiner is generating the first question on{" "}
                  <span className="font-medium text-violet-700">{topic}</span>
                </p>
              </div>
            </motion.div>
          )}

          {phase === "evaluating" && (
            <motion.div
              key="evaluating"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="flex flex-col items-center justify-center py-24 gap-6"
            >
              <div className="relative">
                <div className="bg-gradient-to-br from-violet-600 to-purple-700 p-5 rounded-2xl shadow-lg">
                  <Sparkles className="w-10 h-10 text-white animate-spin" />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-violet-400/30"
                  animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <div className="text-center space-y-2">
                <p className="text-xl font-semibold text-foreground">Reviewing your answer…</p>
                <p className="text-sm text-muted-foreground">
                  Your examiner is evaluating your response on{" "}
                  <span className="font-medium text-violet-700">{topic}</span>
                </p>
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    className="w-2 h-2 rounded-full bg-violet-400"
                    animate={{ opacity: [0.3, 1, 0.3], y: [0, -4, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {phase === "setup" && (
            <motion.div
              key="setup"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="space-y-5"
            >
              <div className="bg-gradient-to-br from-violet-600 to-purple-700 rounded-2xl p-6 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-white/20 p-2.5 rounded-xl">
                    <Mic className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 className="font-bold text-xl">AI Viva Examiner</h2>
                    <p className="text-violet-200 text-sm">Simulates a real oral examination</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4">
                  {[
                    { icon: Target, label: "1 question at a time" },
                    { icon: CheckCircle2, label: "AI evaluates each answer" },
                    { icon: Trophy, label: "XP awarded at end" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="bg-white/10 rounded-xl p-3 text-center">
                      <Icon className="w-4 h-4 mx-auto mb-1 text-violet-200" />
                      <p className="text-xs text-violet-100">{label}</p>
                    </div>
                  ))}
                </div>
              </div>

              {preFillFrom && !preFillDismissed && (
                <div className="flex items-center gap-2 px-4 py-2.5 bg-violet-50 border border-violet-200 rounded-xl">
                  <BookOpen className="w-4 h-4 text-violet-600 shrink-0" />
                  <span className="text-sm font-medium text-violet-700 flex-1">
                    {preFillFrom === "local" ? "Last practised: " : "Pre-filled from: "}
                    <span className="font-semibold">{preFillTopic}</span>
                  </span>
                  <button
                    type="button"
                    aria-label="Clear pre-filled topic"
                    onClick={() => {
                      setTopic("");
                      setPreFillDismissed(true);
                      if (preFillFrom === "local") {
                        localStorage.removeItem(LAST_VIVA_TOPIC_KEY);
                      }
                    }}
                    className="ml-1 text-violet-400 hover:text-violet-700 transition-colors rounded-full focus:outline-none focus:ring-2 focus:ring-violet-400"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              <div className="bg-white rounded-2xl border border-border p-5 space-y-4">
                <h3 className="font-semibold text-base">Configure Your Session</h3>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Topic to be examined on</label>
                  <Input
                    value={topic}
                    onChange={(e) => { setTopic(e.target.value); setStartError(null); }}
                    placeholder="e.g. Dental Pulp, Enamel Structure, Caries..."
                    className="h-11"
                    list="topic-suggestions"
                  />
                  <datalist id="topic-suggestions">
                    {allTopics.map((t) => (
                      <option key={t.value} value={t.value} />
                    ))}
                  </datalist>
                  <p className="text-xs text-muted-foreground">Type any dental topic or pick from the suggestions</p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Subject (optional)</label>
                  <div className="flex flex-wrap gap-2">
                    {["", ...subjectsData.map((s) => s.title)].map((s) => (
                      <button
                        key={s || "any"}
                        onClick={() => setSubject(s)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm font-medium border transition-colors",
                          subject === s
                            ? "bg-violet-600 text-white border-violet-600"
                            : "bg-gray-50 text-gray-700 border-gray-200 hover:border-violet-300 hover:bg-violet-50"
                        )}
                      >
                        {s || "Any Subject"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Number of questions</label>
                  <div className="flex gap-2">
                    {QUESTION_COUNTS.map((n) => (
                      <button
                        key={n}
                        onClick={() => setTotalQuestions(n)}
                        className={cn(
                          "flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-colors",
                          totalQuestions === n
                            ? "bg-violet-600 text-white border-violet-600"
                            : "bg-gray-50 text-gray-700 border-gray-200 hover:border-violet-300 hover:bg-violet-50"
                        )}
                      >
                        {n} Qs
                      </button>
                    ))}
                  </div>
                </div>

                {startError && (
                  <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                    <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-red-700">{startError}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => { setStartError(null); startSession(); }}
                      disabled={!topic.trim() || isLoading}
                      className="shrink-0 text-xs font-semibold text-red-600 hover:text-red-800 underline disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Try again
                    </button>
                  </div>
                )}

                <Button
                  onClick={startSession}
                  disabled={!topic.trim() || isLoading}
                  className="w-full h-12 bg-violet-600 hover:bg-violet-700 text-base font-semibold"
                >
                  {isLoading ? (
                    <><Sparkles className="w-4 h-4 mr-2 animate-spin" /> Preparing your viva...</>
                  ) : (
                    <><Mic className="w-4 h-4 mr-2" /> Start Viva Session</>
                  )}
                </Button>
              </div>

              {user && (
                <div className="flex items-center gap-2 bg-white rounded-xl border border-border px-4 py-3">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span className="text-sm font-medium">Your XP: <span className="text-violet-700">{xp}</span></span>
                  <span className="text-xs text-muted-foreground ml-auto">Earn up to 150 XP this session</span>
                </div>
              )}
            </motion.div>
          )}

          {phase === "active" && (
            <motion.div
              key={`active-${questionNumber}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="bg-white rounded-2xl border border-border p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="font-mono text-xs">Q{questionNumber}/{totalQuestions}</Badge>
                    <span className="text-xs text-muted-foreground truncate max-w-[180px]">{topic}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {records.map((r, i) => {
                      const dotColor = r.evaluation === "correct" ? "bg-green-500" : r.evaluation === "partial" ? "bg-amber-400" : "bg-red-400";
                      return <span key={i} className={cn("w-2.5 h-2.5 rounded-full", dotColor)} />;
                    })}
                    {Array.from({ length: totalQuestions - records.length }).map((_, i) => (
                      <span key={`empty-${i}`} className={cn("w-2.5 h-2.5 rounded-full border-2", i === 0 && phase === "active" ? "border-violet-400 bg-violet-100" : "border-gray-200 bg-gray-50")} />
                    ))}
                  </div>
                </div>
                <Progress value={Math.round(((questionNumber - 1) / totalQuestions) * 100)} className="h-1 mb-4" />

                <div className="bg-violet-50 border border-violet-200 rounded-xl p-4 mb-4">
                  <div className="flex items-start gap-2 mb-2">
                    <Mic className="w-4 h-4 text-violet-600 mt-0.5 shrink-0" />
                    <span className="text-xs font-semibold text-violet-700 uppercase tracking-wide">Examiner asks:</span>
                  </div>
                  <p className="text-base font-medium text-violet-900 leading-relaxed">{currentQuestion}</p>
                </div>

                <div className="space-y-3">
                  <Textarea
                    ref={answerRef}
                    value={currentAnswer}
                    onChange={(e) => setCurrentAnswer(e.target.value)}
                    placeholder="Type your answer here..."
                    className="min-h-[120px] resize-none bg-gray-50 border-gray-200 focus-visible:ring-violet-500"
                    disabled={isLoading}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && currentAnswer.trim()) {
                        submitAnswer();
                      }
                    }}
                  />
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">Ctrl+Enter to submit</span>
                    <Button
                      onClick={submitAnswer}
                      disabled={!currentAnswer.trim() || isLoading}
                      className="bg-violet-600 hover:bg-violet-700"
                    >
                      {isLoading ? (
                        <><Sparkles className="w-4 h-4 mr-2 animate-spin" /> Evaluating...</>
                      ) : (
                        <><Send className="w-4 h-4 mr-2" /> Submit Answer</>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {phase === "reviewing" && records.length > 0 && (() => {
            const last = records[records.length - 1];
            const cfg = EVALUATION_CONFIG[last.evaluation];
            const Icon = cfg.icon;
            const isLastQuestion = questionNumber >= totalQuestions;

            return (
              <motion.div
                key={`review-${questionNumber}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div className="bg-white rounded-2xl border border-border p-4">
                  <div className="flex items-center justify-between mb-3">
                    <Badge variant="secondary" className="font-mono text-xs">Q{questionNumber}/{totalQuestions}</Badge>
                    <div className="flex items-center gap-1.5">
                      {records.map((r, i) => {
                        const dotColor = r.evaluation === "correct" ? "bg-green-500" : r.evaluation === "partial" ? "bg-amber-400" : "bg-red-400";
                        return <span key={i} className={cn("w-2.5 h-2.5 rounded-full", dotColor)} />;
                      })}
                      {Array.from({ length: totalQuestions - records.length }).map((_, i) => (
                        <span key={`empty-${i}`} className="w-2.5 h-2.5 rounded-full border-2 border-gray-200 bg-gray-50" />
                      ))}
                    </div>
                  </div>
                  <Progress value={Math.round((questionNumber / totalQuestions) * 100)} className="h-1 mb-4" />

                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-3.5 mb-3">
                    <p className="text-xs text-muted-foreground mb-1 font-medium">Question asked:</p>
                    <p className="text-sm font-medium text-foreground">{last.question}</p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 mb-3">
                    <p className="text-xs text-muted-foreground mb-1 font-medium">Your answer:</p>
                    <p className="text-sm text-foreground">{last.answer}</p>
                  </div>

                  <div className={cn("rounded-xl border p-4", cfg.bg, cfg.border)}>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon className={cn("w-5 h-5", cfg.color)} />
                      <span className={cn("font-bold text-base", cfg.color)}>{cfg.label}</span>
                      <span className={cn("text-xs ml-auto font-medium", cfg.color)}>{cfg.scoreLabel}</span>
                    </div>
                    <p className="text-sm text-foreground leading-relaxed">{last.feedback}</p>
                    {last.keyPoint && (
                      <div className="mt-3 pt-3 border-t border-current/10 flex items-start gap-2">
                        <Zap className="w-3.5 h-3.5 text-violet-500 mt-0.5 shrink-0" />
                        <p className="text-xs text-violet-800">
                          <span className="font-semibold">Key point: </span>{last.keyPoint}
                        </p>
                      </div>
                    )}
                  </div>

                  <Button
                    onClick={nextQuestion}
                    disabled={isLoading}
                    className="w-full mt-4 bg-violet-600 hover:bg-violet-700"
                  >
                    {isLoading ? (
                      <><Sparkles className="w-4 h-4 mr-2 animate-spin" /> Loading...</>
                    ) : isLastQuestion ? (
                      <><Trophy className="w-4 h-4 mr-2" /> See Results</>
                    ) : (
                      <><ArrowRight className="w-4 h-4 mr-2" /> Next Question</>
                    )}
                  </Button>
                </div>
              </motion.div>
            );
          })()}

          {phase === "complete" && (
            <motion.div
              key="complete"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-5"
            >
              <div className={cn(
                "rounded-2xl p-6 text-white text-center",
                accuracy >= 80 ? "bg-gradient-to-br from-green-500 to-emerald-600" :
                accuracy >= 60 ? "bg-gradient-to-br from-blue-500 to-blue-700" :
                accuracy >= 40 ? "bg-gradient-to-br from-amber-500 to-orange-600" :
                "bg-gradient-to-br from-red-500 to-red-700"
              )}>
                <Trophy className="w-12 h-12 mx-auto mb-3 opacity-90" />
                <h2 className="text-2xl font-bold mb-1">Viva Complete!</h2>
                <p className="text-white/80 text-sm mb-4">{topic}</p>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-white/15 rounded-xl p-3">
                    <div className="text-2xl font-bold">{accuracy}%</div>
                    <div className="text-xs text-white/70 mt-0.5">Accuracy</div>
                  </div>
                  <div className="bg-white/15 rounded-xl p-3">
                    <div className="text-2xl font-bold">{totalScore.toFixed(1)}/{totalQuestions}</div>
                    <div className="text-xs text-white/70 mt-0.5">Score</div>
                  </div>
                  <div className="bg-white/15 rounded-xl p-3">
                    <div className="text-2xl font-bold flex items-center justify-center gap-1">
                      <Zap className="w-5 h-5" />{xpAwarded}
                    </div>
                    <div className="text-xs text-white/70 mt-0.5">XP earned</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-border overflow-hidden">
                <div className="px-5 py-4 border-b border-border">
                  <h3 className="font-bold text-base">Session Review</h3>
                  <div className="flex gap-4 mt-2">
                    {(["correct", "partial", "incorrect"] as const).map((ev) => {
                      const count = records.filter((r) => r.evaluation === ev).length;
                      const cfg = EVALUATION_CONFIG[ev];
                      const Icon = cfg.icon;
                      return (
                        <div key={ev} className="flex items-center gap-1.5">
                          <Icon className={cn("w-4 h-4", cfg.color)} />
                          <span className="text-sm font-semibold">{count}</span>
                          <span className="text-xs text-muted-foreground">{cfg.label}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="divide-y divide-border">
                  {records.map((r, i) => {
                    const cfg = EVALUATION_CONFIG[r.evaluation];
                    const Icon = cfg.icon;
                    return (
                      <div key={i} className="px-5 py-4">
                        <div className="flex items-start gap-3">
                          <div className={cn("mt-0.5 shrink-0 p-1 rounded-full", cfg.bg)}>
                            <Icon className={cn("w-4 h-4", cfg.color)} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-semibold text-muted-foreground">Q{i + 1}</span>
                              <Badge variant="outline" className={cn("text-xs border-none", cfg.bg, cfg.color)}>
                                {cfg.label}
                              </Badge>
                            </div>
                            <p className="text-sm font-medium text-foreground mb-1">{r.question}</p>
                            <p className="text-xs text-muted-foreground mb-2 italic">"{r.answer}"</p>
                            <p className="text-xs text-foreground bg-gray-50 rounded-lg p-2.5 leading-relaxed">{r.feedback}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={resetSession}
                  variant="outline"
                  className="flex-1 h-12"
                >
                  <RotateCcw className="w-4 h-4 mr-2" /> New Session
                </Button>
                <Link href="/tests" className="flex-1">
                  <Button className="w-full h-12 bg-violet-600 hover:bg-violet-700">
                    <BookOpen className="w-4 h-4 mr-2" /> Back to Tests
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
