import { useState } from "react";
import { Link } from "wouter";
import { useProgress } from "@/hooks/useProgress";
import { useUser } from "@/context/UserContext";
import { getAllTopics, getTopic, subjectsData } from "@/data/subjects";
import { useAiAsk } from "@workspace/api-client-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MarkdownMessage } from "@/components/MarkdownMessage";
import {
  Flame, Star, BrainCircuit, ChevronRight, Sparkles, Mic,
  BookOpen, Activity, Target, ArrowRight, Play, Clock,
  CheckCircle2, AlertCircle, Zap, ClipboardList,
} from "lucide-react";
import { isPast } from "date-fns";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 17) return "Good afternoon";
  return "Good evening";
}

export default function Home() {
  const { user } = useUser();
  const { streak, xp, progress } = useProgress();
  const [aiQuery, setAiQuery] = useState("");
  const askMutation = useAiAsk();
  const [aiReply, setAiReply] = useState<string | null>(null);

  const level = Math.floor(xp / 500) + 1;
  const xpToNext = 500 - (xp % 500);

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    setAiReply(null);
    askMutation.mutate(
      { data: { question: aiQuery, mode: "standard" } },
      { onSuccess: (data) => setAiReply(data.reply ?? data.response) }
    );
  };

  const topics = getAllTopics();

  const lastOpenedSlug = Object.entries(progress)
    .filter(([, p]) => p.lastOpenedAt)
    .sort((a, b) => new Date(b[1].lastOpenedAt!).getTime() - new Date(a[1].lastOpenedAt!).getTime())[0]?.[0];

  const lastOpenedTopic = lastOpenedSlug
    ? getTopic(topics.find((t) => t.slug === lastOpenedSlug)?.subjectSlug || "", lastOpenedSlug)
    : null;

  const dueRevisions = Object.entries(progress)
    .filter(([, p]) => p.completed && p.revisionDueAt && isPast(new Date(p.revisionDueAt)))
    .map(([slug]) => topics.find((t) => t.slug === slug))
    .filter(Boolean)
    .slice(0, 3);

  const recommendedTopics = topics.filter((t) => !progress[t.slug]?.completed).slice(0, 3);

  const totalTopics = subjectsData.reduce((a, s) => a + s.units.reduce((b, u) => b + u.topics.length, 0), 0);
  const completedCount = Object.values(progress).filter((p) => p.completed).length;
  const overallPct = Math.round((completedCount / totalTopics) * 100);

  const featureCards = [
    {
      href: "/ai-tutor",
      icon: BrainCircuit,
      color: "from-violet-500 to-violet-600",
      bg: "bg-violet-50 border-violet-200",
      label: "AI Mentor",
      desc: "Ask anything — get mentor-style answers",
    },
    {
      href: "/viva",
      icon: Mic,
      color: "from-purple-500 to-purple-600",
      bg: "bg-purple-50 border-purple-200",
      label: "Viva Session",
      desc: "Oral exam simulation with AI examiner",
      badge: "New",
    },
    {
      href: "/quiz/mixed",
      icon: Zap,
      color: "from-amber-500 to-orange-500",
      bg: "bg-amber-50 border-amber-200",
      label: "Mixed Quiz",
      desc: "20 random MCQs — 45s timer",
    },
    {
      href: "/subject-test",
      icon: ClipboardList,
      color: "from-rose-500 to-pink-600",
      bg: "bg-rose-50 border-rose-200",
      label: "Subject Tests",
      desc: "MCQs by subject & difficulty level",
      badge: "New",
    },
    {
      href: "/subjects",
      icon: BookOpen,
      color: "from-blue-500 to-blue-600",
      bg: "bg-blue-50 border-blue-200",
      label: "Study Topics",
      desc: "30 topics across 3 subjects",
    },
  ];

  return (
    <div className="p-5 md:p-8 max-w-7xl mx-auto space-y-7">

      {/* ── Hero Header ── */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-blue-600 to-indigo-700 p-6 md:p-8 text-white shadow-lg"
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: "radial-gradient(circle at 80% 20%, white 1px, transparent 1px), radial-gradient(circle at 20% 80%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div>
            <p className="text-blue-200 text-sm font-medium mb-1">{getGreeting()} 👋</p>
            <h1 className="text-2xl md:text-3xl font-bold leading-tight">
              {user?.name ? user.name : "Welcome Back"}
            </h1>
            {user?.examGoal && (
              <p className="text-blue-200 text-sm mt-1">Preparing for <span className="font-semibold text-white">{user.examGoal}</span></p>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-center min-w-[80px]">
              <Flame className="w-5 h-5 text-amber-300 mx-auto mb-1" />
              <div className="text-xl font-bold">{streak}</div>
              <div className="text-[11px] text-blue-200">Day Streak</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-center min-w-[80px]">
              <Star className="w-5 h-5 text-yellow-300 mx-auto mb-1" />
              <div className="text-xl font-bold">{xp}</div>
              <div className="text-[11px] text-blue-200">Total XP</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-center min-w-[80px]">
              <Target className="w-5 h-5 text-green-300 mx-auto mb-1" />
              <div className="text-xl font-bold">Lv {level}</div>
              <div className="text-[11px] text-blue-200">{xpToNext} to next</div>
            </div>
            <div className="bg-white/15 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-center min-w-[80px]">
              <CheckCircle2 className="w-5 h-5 text-green-300 mx-auto mb-1" />
              <div className="text-xl font-bold">{overallPct}%</div>
              <div className="text-[11px] text-blue-200">Curriculum</div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative mt-5">
          <div className="flex justify-between text-xs text-blue-200 mb-1.5">
            <span>{completedCount} of {totalTopics} topics completed</span>
            <span>{overallPct}%</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-white/70 rounded-full transition-all duration-700"
              style={{ width: `${overallPct}%` }}
            />
          </div>
        </div>
      </motion.div>

      {/* ── Quick Feature Cards ── */}
      <div>
        <h2 className="text-lg font-bold mb-4 text-foreground">Quick Start</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {featureCards.map((f, i) => (
            <motion.div
              key={f.href}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={f.href}>
                <div className={cn("border rounded-xl p-4 cursor-pointer hover:shadow-md transition-all group h-full", f.bg)}>
                  <div className={cn("w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center mb-3 group-hover:scale-110 transition-transform", f.color)}>
                    <f.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex items-center gap-1.5 mb-1">
                    <p className="font-bold text-sm text-foreground">{f.label}</p>
                    {f.badge && (
                      <span className="text-[10px] bg-purple-600 text-white px-1.5 py-0.5 rounded-full font-semibold">{f.badge}</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        {/* ── Left: Continue + Recommended ── */}
        <div className="md:col-span-2 space-y-6">

          {/* Continue Learning */}
          <div>
            <h2 className="text-lg font-bold mb-3">Continue Learning</h2>
            {lastOpenedTopic ? (
              <Link href={`/topic/${lastOpenedTopic.subjectSlug}/${lastOpenedTopic.slug}`}>
                <Card className="hover:shadow-md hover:border-primary/40 transition-all cursor-pointer group border-primary/20 bg-gradient-to-r from-blue-50 to-white">
                  <CardContent className="p-5 flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-xl group-hover:bg-primary/20 transition-colors shrink-0">
                      <Play className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-primary mb-0.5">{lastOpenedTopic.subjectTitle}</p>
                      <h3 className="font-bold text-base truncate">{lastOpenedTopic.title}</h3>
                      <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">{lastOpenedTopic.shortDescription}</p>
                    </div>
                    <div className="shrink-0 flex items-center gap-1 text-primary font-medium text-sm">
                      Resume <ChevronRight className="w-4 h-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ) : (
              <Card className="border-dashed">
                <CardContent className="p-8 text-center">
                  <BookOpen className="w-10 h-10 mx-auto mb-3 text-muted-foreground/40" />
                  <p className="font-medium text-muted-foreground">You haven't started yet</p>
                  <p className="text-sm text-muted-foreground mt-1">Pick a topic to begin your dental journey</p>
                  <Link href="/subjects">
                    <Button className="mt-4">Browse Subjects <ArrowRight className="w-4 h-4 ml-1.5" /></Button>
                  </Link>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Recommended Topics */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold">Recommended Next</h2>
              <Link href="/subjects">
                <button className="text-sm text-primary font-medium flex items-center gap-1 hover:underline">
                  All subjects <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Link>
            </div>
            <div className="space-y-2.5">
              {recommendedTopics.length > 0 ? recommendedTopics.map((t) => (
                <Link key={t.slug} href={`/topic/${t.subjectSlug}/${t.slug}`}>
                  <div className="bg-white border border-border rounded-xl p-4 flex items-center gap-3 hover:border-primary/40 hover:shadow-sm transition-all cursor-pointer group">
                    <div className="w-9 h-9 rounded-lg bg-gray-100 group-hover:bg-primary/10 flex items-center justify-center shrink-0 transition-colors">
                      <BookOpen className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <p className="text-xs text-muted-foreground">{t.subjectTitle}</p>
                        {t.highYield && <span className="text-[10px] bg-amber-100 text-amber-700 px-1.5 rounded font-semibold">⭐ HY</span>}
                      </div>
                      <p className="font-semibold text-sm truncate">{t.title}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" /> {t.estimatedMinutes}m
                      </div>
                      {t.vivaQuestions && t.vivaQuestions.length > 0 && (
                        <div className="flex items-center gap-1 bg-rose-50 text-rose-600 border border-rose-200 rounded-full px-1.5 py-0.5 text-xs font-medium">
                          <Mic className="w-3 h-3" />
                          {t.vivaQuestions.length} Q
                        </div>
                      )}
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </Link>
              )) : (
                <div className="text-center py-8 text-muted-foreground bg-white border rounded-xl">
                  <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-500" />
                  <p className="font-medium text-green-700">All topics completed!</p>
                </div>
              )}
            </div>
          </div>

          {/* AI Quick Ask */}
          <div>
            <h2 className="text-lg font-bold mb-3">Ask AI Mentor</h2>
            <Card className="border-violet-200 bg-gradient-to-r from-violet-50 to-white overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-violet-100 p-2.5 rounded-xl">
                    <BrainCircuit className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-violet-900 text-sm">Quick Question</p>
                    <p className="text-xs text-violet-600">Get a mentor-style answer instantly</p>
                  </div>
                </div>

                <form onSubmit={handleAiSubmit} className="flex gap-2">
                  <Input
                    value={aiQuery}
                    onChange={(e) => setAiQuery(e.target.value)}
                    placeholder="E.g. What is the difference between enamel and dentine?"
                    className="bg-white border-violet-200 focus-visible:ring-violet-500 text-sm"
                  />
                  <Button
                    type="submit"
                    disabled={askMutation.isPending || !aiQuery.trim()}
                    className="bg-violet-600 hover:bg-violet-700 shrink-0"
                  >
                    {askMutation.isPending ? (
                      <Sparkles className="w-4 h-4 animate-spin" />
                    ) : "Ask"}
                  </Button>
                </form>

                {askMutation.isPending && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-violet-600">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    Mentor is thinking…
                  </div>
                )}

                {aiReply && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-4 bg-white rounded-xl border border-violet-100 shadow-sm"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-violet-500" />
                      <span className="text-xs font-semibold text-violet-700">AI Mentor says:</span>
                    </div>
                    <MarkdownMessage content={aiReply} className="text-sm" />
                    <Link href="/ai-tutor">
                      <button className="mt-3 text-xs text-violet-600 font-medium flex items-center gap-1 hover:underline">
                        Continue in AI Mentor <ArrowRight className="w-3 h-3" />
                      </button>
                    </Link>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* ── Right: Today's Actions + Stats ── */}
        <div className="space-y-5">

          {/* Due Revisions */}
          <div>
            <h2 className="text-base font-bold mb-3 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" /> Today's Revisions
            </h2>
            <Card className="border-amber-200 bg-amber-50/40">
              <CardContent className="p-4 space-y-2.5">
                {dueRevisions.length > 0 ? (
                  <>
                    {dueRevisions.map((topic) => topic && (
                      <Link key={topic.slug} href={`/flashcards/${topic.subjectSlug}/${topic.slug}`}>
                        <div className="bg-white rounded-lg border border-amber-100 hover:border-amber-300 p-3 cursor-pointer transition-all group">
                          <p className="font-medium text-sm">{topic.title}</p>
                          <p className="text-xs text-amber-700 mt-0.5 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Due for revision
                          </p>
                        </div>
                      </Link>
                    ))}
                    <Link href="/tests">
                      <Button variant="outline" size="sm" className="w-full border-amber-300 text-amber-800 hover:bg-amber-100 text-xs">
                        View all due <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </Link>
                  </>
                ) : (
                  <div className="text-center py-5">
                    <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-green-500" />
                    <p className="text-sm font-medium text-green-700">All caught up!</p>
                    <p className="text-xs text-muted-foreground mt-1">No revisions due today</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Study Progress Rings */}
          <div>
            <h2 className="text-base font-bold mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" /> Subject Progress
            </h2>
            <Card>
              <CardContent className="p-4 space-y-3">
                {subjectsData.map((sub) => {
                  const total = sub.units.reduce((a, u) => a + u.topics.length, 0);
                  const done = sub.units.reduce(
                    (a, u) => a + u.topics.filter((t) => progress[t.slug]?.completed).length,
                    0
                  );
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  return (
                    <div key={sub.slug}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium text-foreground truncate">{sub.title.replace("Dental ", "").replace("Oral ", "Oral ")}</span>
                        <span className="text-muted-foreground text-xs">{done}/{total}</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-700"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Start Viva CTA */}
          <Link href="/viva">
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-purple-600 to-violet-700 p-4 cursor-pointer hover:shadow-lg transition-all group">
              <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full" />
              <div className="absolute -right-2 -bottom-6 w-16 h-16 bg-white/10 rounded-full" />
              <div className="relative">
                <div className="bg-white/20 w-9 h-9 rounded-xl flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                  <Mic className="w-5 h-5 text-white" />
                </div>
                <p className="font-bold text-white text-sm mb-0.5">Start Viva Session</p>
                <p className="text-xs text-purple-200">AI oral examiner · earn up to 150 XP</p>
                <div className="flex items-center gap-1 mt-2.5 text-xs text-white font-semibold">
                  Begin now <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
