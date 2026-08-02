import { useState } from "react";
import { Link } from "wouter";
import { subjectsData } from "@/data/subjects";
import { useProgress } from "@/hooks/useProgress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Clock, FileText, BrainCircuit, Activity, ChevronRight, Play, BookOpen, Lock, Mic, CheckCircle2, XCircle, AlertCircle, Zap, ChevronDown, ChevronUp, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";
import { isPast, format } from "date-fns";

const EVALUATION_CONFIG = {
  correct: { icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50", border: "border-green-200", label: "Correct" },
  partial: { icon: AlertCircle, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-200", label: "Partial" },
  incorrect: { icon: XCircle, color: "text-red-500", bg: "bg-red-50", border: "border-red-200", label: "Incorrect" },
};

export default function Tests() {
  const { progress, vivaHistory } = useProgress();
  const [selectedMode, setSelectedMode] = useState<'subject' | null>(null);
  const [expandedVivaId, setExpandedVivaId] = useState<string | null>(null);

  const getDueRevisions = () => {
    const due: { title: string; slug: string; subjectSlug: string }[] = [];
    subjectsData.forEach(sub => {
      sub.units.forEach(u => {
        u.topics.forEach(t => {
          const p = progress[t.slug];
          if (p?.completed && p.revisionDueAt && isPast(new Date(p.revisionDueAt))) {
            due.push({ title: t.title, slug: t.slug, subjectSlug: sub.slug });
          }
        });
      });
    });
    return due.slice(0, 5);
  };

  const getRecentCompletions = () => {
    const completions: { title: string; slug: string; subjectSlug: string; subjectTitle: string; postScore: number; masteryLevel: string | null; attempts: number }[] = [];
    subjectsData.forEach(sub => {
      sub.units.forEach(u => {
        u.topics.forEach(t => {
          const p = progress[t.slug];
          if (p?.completed && p.postScore !== null) {
            completions.push({
              title: t.title,
              slug: t.slug,
              subjectSlug: sub.slug,
              subjectTitle: sub.title,
              postScore: p.postScore,
              masteryLevel: p.masteryLevel,
              attempts: p.attempts || 0,
            });
          }
        });
      });
    });
    return completions.slice(0, 8);
  };

  const dueRevisions = getDueRevisions();
  const recentCompletions = getRecentCompletions();

  const subjectTestStats = subjectsData.map(sub => {
    const topics = sub.units.flatMap(u => u.topics);
    const completed = topics.filter(t => progress[t.slug]?.completed).length;
    const avgScore = topics.reduce((sum, t) => sum + (progress[t.slug]?.postScore || 0), 0);
    const scoredTopics = topics.filter(t => progress[t.slug]?.postScore !== null).length;
    return {
      slug: sub.slug,
      title: sub.title,
      total: topics.length,
      completed,
      avgScore: scoredTopics > 0 ? Math.round(avgScore / scoredTopics) : null,
      topics,
    };
  });

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Practice Tests</h1>
        <p className="text-muted-foreground mt-1">Test your knowledge with topic-level quizzes and revision sessions.</p>
      </div>

      {/* Test Mode Cards */}
      <div className="grid md:grid-cols-2 gap-5">
        <Card
          className={cn("cursor-pointer transition-all hover:shadow-md", selectedMode === 'subject' && "border-primary ring-2 ring-primary/20")}
          onClick={() => setSelectedMode(selectedMode === 'subject' ? null : 'subject')}
        >
          <CardContent className="p-6 flex items-start gap-4">
            <div className="bg-blue-100 p-3 rounded-xl shrink-0 mt-1">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">Subject-Wise Topic Tests</h3>
              <p className="text-sm text-muted-foreground mb-2">Pick any topic and take its pre-test or post-test. Track improvement topic by topic.</p>
              <Badge variant="secondary">Interactive — Live</Badge>
            </div>
          </CardContent>
        </Card>

        <Link href="/quiz/mixed">
          <Card className="cursor-pointer transition-all hover:shadow-md hover:border-violet-400">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="bg-violet-100 p-3 rounded-xl shrink-0 mt-1">
                <BrainCircuit className="w-6 h-6 text-violet-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">Mixed Bag Quiz</h3>
                <p className="text-sm text-muted-foreground mb-2">Up to 20 randomised questions from all 3 subjects, shuffled each time. 45s timer per question.</p>
                <Badge variant="secondary" className="bg-violet-100 text-violet-800">Start instantly</Badge>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/viva" className="md:col-span-2">
          <Card className="cursor-pointer transition-all hover:shadow-md hover:border-purple-400 border-purple-200 bg-gradient-to-br from-purple-50 to-violet-50">
            <CardContent className="p-6 flex items-start gap-4">
              <div className="bg-purple-100 p-3 rounded-xl shrink-0 mt-1">
                <Mic className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-lg">AI Viva Session</h3>
                  <Badge className="bg-purple-600 hover:bg-purple-600 text-xs">New</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">
                  An AI examiner asks you 5–10 viva questions one at a time, evaluates each answer, and awards XP based on your accuracy.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">Oral exam simulation</Badge>
                  <Badge variant="secondary" className="bg-purple-100 text-purple-800">Instant AI feedback</Badge>
                  <Badge variant="secondary" className="bg-amber-100 text-amber-800">Up to 150 XP</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Subject-Wise Panel */}
      {selectedMode === 'subject' && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Choose a Subject and Topic</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {subjectTestStats.map((sub) => (
              <div key={sub.slug}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-primary" />
                    <h3 className="font-semibold">{sub.title}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {sub.avgScore !== null && (
                      <Badge variant="secondary" className="text-xs">{sub.avgScore}% avg</Badge>
                    )}
                    <span className="text-xs text-muted-foreground">{sub.completed}/{sub.total} done</span>
                  </div>
                </div>
                <Progress value={sub.total > 0 ? Math.round((sub.completed / sub.total) * 100) : 0} className="h-1.5 mb-3" />
                <div className="grid sm:grid-cols-2 gap-2">
                  {sub.topics.map(t => {
                    const p = progress[t.slug];
                    const postScore = p?.postScore;
                    const ml = p?.masteryLevel;
                    return (
                      <div key={t.slug} className="flex items-center justify-between p-2.5 rounded-lg border bg-gray-50 hover:bg-white hover:border-primary/30 transition-all">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <p className="text-sm font-medium truncate">{t.title}</p>
                            {t.vivaQuestions && t.vivaQuestions.length > 0 && (
                              <div className="flex items-center gap-1 bg-rose-50 text-rose-600 border border-rose-200 rounded-full px-1.5 py-0.5 text-xs font-medium shrink-0">
                                <Mic className="w-3 h-3" />
                                {t.vivaQuestions.length} Q
                              </div>
                            )}
                          </div>
                          {postScore !== null && postScore !== undefined && (
                            <p className={cn("text-xs mt-0.5", ml === 'mastered' ? 'text-green-600' : ml === 'good' ? 'text-blue-600' : ml === 'developing' ? 'text-amber-600' : 'text-red-600')}>
                              Post: {postScore}% · {ml}
                            </p>
                          )}
                        </div>
                        <div className="flex gap-1.5 shrink-0 ml-2">
                          <Link href={`/quiz/${sub.slug}/${t.slug}/pretest`}>
                            <Button size="sm" variant="outline" className="h-7 text-xs px-2">Pre</Button>
                          </Link>
                          <Link href={`/quiz/${sub.slug}/${t.slug}/posttest`}>
                            <Button size="sm" className="h-7 text-xs px-2 bg-primary">Post</Button>
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Due for Revision Panel (always shown when there are due revisions) */}
      {dueRevisions.length > 0 && (
        <Card className="border-amber-200 bg-amber-50/30">
          <CardHeader className="pb-3">
            <CardTitle className="text-base text-amber-800">Topics Due for Revision ({dueRevisions.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {dueRevisions.map((rev, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border bg-white border-amber-100">
                  <div>
                    <p className="font-medium text-sm">{rev.title}</p>
                    <p className="text-xs text-amber-700 mt-0.5">Revision overdue</p>
                  </div>
                  <Link href={`/quiz/${rev.subjectSlug}/${rev.slug}/posttest`}>
                    <Button size="sm" className="bg-amber-600 hover:bg-amber-700">
                      Revise <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Mock Test Card — Coming Soon */}
      <Card className="bg-gradient-to-br from-amber-50 to-white border-amber-100 opacity-75">
        <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="bg-amber-100 p-4 rounded-full shrink-0">
            <Clock className="w-8 h-8 text-amber-600" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
              <h3 className="font-bold text-xl">Timed Grand Mock</h3>
              <Badge className="bg-amber-500 hover:bg-amber-500 w-fit mx-auto md:mx-0">NEET MDS Pattern</Badge>
            </div>
            <p className="text-sm text-muted-foreground max-w-2xl">
              Full-length mock exam: 240 questions, 3-hour timed session, negative marking. Complete more topics to unlock.
            </p>
          </div>
          <Button size="lg" disabled className="w-full md:w-auto whitespace-nowrap opacity-60 cursor-not-allowed">
            <Lock className="w-4 h-4 mr-2" /> Coming Soon
          </Button>
        </CardContent>
      </Card>

      {/* Viva History */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Mic className="w-5 h-5 text-purple-600" /> Viva History
        </h2>
        <Card>
          {vivaHistory.length > 0 ? (
            <div className="divide-y divide-border">
              {vivaHistory.map((entry) => {
                const isExpanded = expandedVivaId === entry.id;
                const correctCount = entry.records.filter(r => r.evaluation === "correct").length;
                const partialCount = entry.records.filter(r => r.evaluation === "partial").length;
                const incorrectCount = entry.records.filter(r => r.evaluation === "incorrect").length;
                return (
                  <div key={entry.id}>
                    <button
                      className="w-full text-left p-4 sm:p-5 hover:bg-gray-50 transition-colors"
                      onClick={() => setExpandedVivaId(isExpanded ? null : entry.id)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1 flex-wrap">
                            {entry.subject && (
                              <Badge variant="secondary" className="text-xs bg-purple-100 text-purple-800">{entry.subject}</Badge>
                            )}
                            <span className="text-xs text-muted-foreground">{format(new Date(entry.date), "d MMM yyyy, h:mm a")}</span>
                            <span className="text-xs text-muted-foreground">{entry.totalQuestions} questions</span>
                          </div>
                          <h4 className="font-semibold text-foreground truncate">{entry.topic}</h4>
                          <div className="flex items-center gap-3 mt-1.5">
                            {(["correct", "partial", "incorrect"] as const).map((ev) => {
                              const count = ev === "correct" ? correctCount : ev === "partial" ? partialCount : incorrectCount;
                              const cfg = EVALUATION_CONFIG[ev];
                              const Icon = cfg.icon;
                              return (
                                <span key={ev} className="flex items-center gap-1">
                                  <Icon className={cn("w-3.5 h-3.5", cfg.color)} />
                                  <span className="text-xs font-medium">{count}</span>
                                </span>
                              );
                            })}
                          </div>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <div className={cn("font-bold text-lg tabular-nums",
                              entry.accuracy >= 80 ? "text-green-600" :
                              entry.accuracy >= 60 ? "text-blue-600" :
                              entry.accuracy >= 40 ? "text-amber-600" : "text-red-600"
                            )}>
                              {entry.accuracy}%
                            </div>
                            <div className="text-xs text-muted-foreground">accuracy</div>
                          </div>
                          <div className="flex items-center gap-1 text-amber-600">
                            <Zap className="w-3.5 h-3.5" />
                            <span className="text-sm font-semibold">{entry.xpEarned} XP</span>
                          </div>
                          {isExpanded ? (
                            <ChevronUp className="w-4 h-4 text-muted-foreground" />
                          ) : (
                            <ChevronDown className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="border-t border-border bg-gray-50/50 divide-y divide-border">
                        {entry.records.map((r, idx) => {
                          const cfg = EVALUATION_CONFIG[r.evaluation];
                          const Icon = cfg.icon;
                          return (
                            <div key={idx} className="px-5 py-4 space-y-2">
                              <div className="flex items-start gap-2">
                                <span className="text-xs font-bold text-muted-foreground mt-0.5 w-5 shrink-0">Q{idx + 1}</span>
                                <p className="text-sm font-medium text-foreground">{r.question}</p>
                              </div>
                              <div className="pl-7">
                                <p className="text-xs text-muted-foreground mb-1 font-medium">Your answer:</p>
                                <p className="text-sm text-foreground bg-white border border-border rounded-lg px-3 py-2">{r.answer}</p>
                              </div>
                              <div className={cn("pl-7")}>
                                <div className={cn("rounded-lg border px-3 py-2.5", cfg.bg, cfg.border)}>
                                  <div className="flex items-center gap-1.5 mb-1">
                                    <Icon className={cn("w-3.5 h-3.5", cfg.color)} />
                                    <span className={cn("text-xs font-bold", cfg.color)}>{cfg.label}</span>
                                  </div>
                                  <p className="text-xs text-foreground leading-relaxed">{r.feedback}</p>
                                  {r.keyPoint && (
                                    <div className="mt-2 pt-2 border-t border-current/10 flex items-start gap-1.5">
                                      <Zap className="w-3 h-3 text-violet-500 mt-0.5 shrink-0" />
                                      <p className="text-xs text-violet-800">
                                        <span className="font-semibold">Key point: </span>{r.keyPoint}
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="p-10 text-center text-muted-foreground">
              <Trophy className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No viva sessions yet</p>
              <p className="text-sm mt-1">Complete an AI Viva Session to see your history here.</p>
              <Link href="/viva">
                <Button className="mt-4 bg-purple-600 hover:bg-purple-700">
                  <Mic className="w-4 h-4 mr-2" /> Start a Viva
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>

      {/* Real Test History from Progress */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" /> Completed Quiz History
        </h2>
        <Card>
          {recentCompletions.length > 0 ? (
            <div className="divide-y divide-border">
              {recentCompletions.map((item, i) => (
                <div key={i} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-gray-50 transition-colors">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary" className="text-xs">{item.subjectTitle}</Badge>
                      <span className="text-xs text-muted-foreground">{item.attempts} attempt{item.attempts !== 1 ? 's' : ''}</span>
                    </div>
                    <h4 className="font-semibold text-foreground">{item.title}</h4>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={cn("capitalize border-none text-xs",
                      item.masteryLevel === 'mastered' ? 'bg-green-100 text-green-800' :
                      item.masteryLevel === 'good' ? 'bg-blue-100 text-blue-800' :
                      item.masteryLevel === 'developing' ? 'bg-amber-100 text-amber-800' :
                      'bg-red-100 text-red-800'
                    )}>
                      {item.masteryLevel}
                    </Badge>
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Post-test</div>
                      <div className={cn("font-bold text-lg tabular-nums",
                        item.postScore >= 80 ? 'text-green-600' : item.postScore >= 60 ? 'text-amber-600' : 'text-red-600'
                      )}>
                        {item.postScore}%
                      </div>
                    </div>
                    <Link href={`/topic/${item.subjectSlug}/${item.slug}`}>
                      <Button variant="ghost" size="sm" className="hidden sm:flex">
                        <Play className="w-3.5 h-3.5 mr-1" /> Retry
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center text-muted-foreground">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="font-medium">No quiz history yet</p>
              <p className="text-sm mt-1">Complete post-tests on topic pages to see your history here.</p>
              <Link href="/subjects">
                <Button className="mt-4">Browse Subjects</Button>
              </Link>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
