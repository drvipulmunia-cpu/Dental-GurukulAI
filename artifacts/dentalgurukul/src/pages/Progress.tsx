import { useProgress } from "@/hooks/useProgress";
import { useBookmarks } from "@/hooks/useBookmarks";
import { subjectsData } from "@/data/subjects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Star, Trophy, Target, BookOpen, AlertTriangle, TrendingUp, Clock, CheckCircle2, BarChart3, Bookmark, Trash2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from "recharts";
import { isPast } from "date-fns";
import { Link } from "wouter";

export default function ProgressDashboard() {
  const { progress, xp, streak, getBadges } = useProgress();
  const { bookmarks, removeBookmark, bookmarkCount } = useBookmarks();

  const badges = getBadges();

  let masteredCount = 0;
  let totalAttempted = 0;
  let totalImprovement = 0;
  let improvementCount = 0;
  let totalPreScore = 0;
  let totalPostScore = 0;
  let preScoreCount = 0;
  let postScoreCount = 0;
  let totalAttempts = 0;
  let totalDueRevisions = 0;
  let revisedOnTime = 0;

  const weakTopics: { title: string; slug: string; subjectSlug: string }[] = [];
  const chartData: { name: string; pre: number; post: number; improvement: number }[] = [];
  const recentHistory: { title: string; slug: string; subjectSlug: string; postScore: number; attempts: number; masteryLevel: string | null; revisedAt: string | null }[] = [];

  const subjectStats: Record<string, { title: string; total: number; completed: number; mastered: number; avgPost: number; postCount: number }> = {};

  subjectsData.forEach(sub => {
    subjectStats[sub.slug] = { title: sub.title, total: 0, completed: 0, mastered: 0, avgPost: 0, postCount: 0 };
    sub.units.forEach(u => {
      u.topics.forEach(t => {
        subjectStats[sub.slug].total++;
        const p = progress[t.slug];
        if (p) {
          totalAttempted++;
          totalAttempts += p.attempts || 0;
          if (p.masteryLevel === 'mastered') masteredCount++;
          if (p.masteryLevel === 'weak') weakTopics.push({ title: t.title, slug: t.slug, subjectSlug: sub.slug });
          if (p.completed) {
            subjectStats[sub.slug].completed++;
            if (p.masteryLevel === 'mastered') subjectStats[sub.slug].mastered++;
          }
          if (p.preScore !== null) { totalPreScore += p.preScore; preScoreCount++; }
          if (p.postScore !== null) {
            totalPostScore += p.postScore;
            postScoreCount++;
            subjectStats[sub.slug].avgPost += p.postScore;
            subjectStats[sub.slug].postCount++;
          }
          if (p.preScore !== null && p.postScore !== null) {
            const diff = p.postScore - p.preScore;
            totalImprovement += diff;
            improvementCount++;
            if (chartData.length < 6) {
              chartData.push({
                name: t.title.length > 14 ? t.title.substring(0, 13) + '…' : t.title,
                pre: p.preScore,
                post: p.postScore,
                improvement: diff,
              });
            }
          }
          if (p.revisionDueAt) {
            totalDueRevisions++;
            if (isPast(new Date(p.revisionDueAt)) && p.revisedAt && new Date(p.revisedAt) >= new Date(p.revisionDueAt)) {
              revisedOnTime++;
            }
          }
          if (p.completed && p.postScore !== null) {
            recentHistory.push({ title: t.title, slug: t.slug, subjectSlug: sub.slug, postScore: p.postScore, attempts: p.attempts || 0, masteryLevel: p.masteryLevel, revisedAt: p.revisedAt });
          }
        }
      });
    });
    if (subjectStats[sub.slug].postCount > 0) {
      subjectStats[sub.slug].avgPost = Math.round(subjectStats[sub.slug].avgPost / subjectStats[sub.slug].postCount);
    }
  });

  const avgImprovement = improvementCount > 0 ? Math.round(totalImprovement / improvementCount) : 0;
  const avgPre = preScoreCount > 0 ? Math.round(totalPreScore / preScoreCount) : 0;
  const avgPost = postScoreCount > 0 ? Math.round(totalPostScore / postScoreCount) : 0;
  const revisionCompletionRate = totalDueRevisions > 0 ? Math.round((revisedOnTime / totalDueRevisions) * 100) : 100;

  const totalTopics = subjectsData.reduce((acc, s) => acc + s.units.reduce((a2, u) => a2 + u.topics.length, 0), 0);

  const strongestSubject = Object.values(subjectStats).reduce((best, cur) =>
    cur.postCount > 0 && cur.avgPost > (best.postCount > 0 ? best.avgPost : 0) ? cur : best,
    { title: 'N/A', total: 0, completed: 0, mastered: 0, avgPost: 0, postCount: 0 }
  );

  const level = Math.floor(xp / 500) + 1;
  const xpToNext = 500 - (xp % 500);

  const radarData = Object.values(subjectStats).map(s => ({
    subject: s.title.replace('Dental ', '').replace('Oral ', 'Oral '),
    score: s.postCount > 0 ? s.avgPost : 0,
  }));

  const sortedHistory = recentHistory.sort((a, b) => (b.revisedAt || '').localeCompare(a.revisedAt || '')).slice(0, 6);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Progress & Insights</h1>
        <p className="text-muted-foreground mt-1">Track your growth and identify areas for improvement.</p>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-50 to-white border-amber-100">
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <Flame className="w-7 h-7 text-amber-500 mb-1" />
            <div className="text-2xl font-bold text-amber-600">{streak}</div>
            <div className="text-xs font-medium text-amber-800">Day Streak</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-100">
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <Star className="w-7 h-7 text-blue-500 mb-1" />
            <div className="text-2xl font-bold text-blue-600">{xp}</div>
            <div className="text-xs font-medium text-blue-800">Total XP</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-white border-green-100">
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <Target className="w-7 h-7 text-green-500 mb-1" />
            <div className="text-2xl font-bold text-green-600">{masteredCount}/{totalTopics}</div>
            <div className="text-xs font-medium text-green-800">Topics Mastered</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-violet-50 to-white border-violet-100">
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <TrendingUp className="w-7 h-7 text-violet-500 mb-1" />
            <div className={`text-2xl font-bold ${avgImprovement >= 0 ? 'text-violet-600' : 'text-red-600'}`}>
              {avgImprovement >= 0 ? '+' : ''}{avgImprovement}%
            </div>
            <div className="text-xs font-medium text-violet-800">Avg Improvement</div>
          </CardContent>
        </Card>
      </div>

      {/* Second Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <BarChart3 className="w-6 h-6 text-primary mb-1" />
            <div className="text-xl font-bold">{avgPre}%</div>
            <div className="text-xs text-muted-foreground">Avg Pre-test Score</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <CheckCircle2 className="w-6 h-6 text-green-600 mb-1" />
            <div className="text-xl font-bold text-green-600">{avgPost}%</div>
            <div className="text-xs text-muted-foreground">Avg Post-test Score</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <Clock className="w-6 h-6 text-amber-600 mb-1" />
            <div className="text-xl font-bold text-amber-600">{revisionCompletionRate}%</div>
            <div className="text-xs text-muted-foreground">Revision On-Time Rate</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex flex-col items-center justify-center text-center">
            <BookOpen className="w-6 h-6 text-blue-600 mb-1" />
            <div className="text-xl font-bold text-blue-600">{totalAttempts}</div>
            <div className="text-xs text-muted-foreground">Total Quiz Attempts</div>
          </CardContent>
        </Card>
      </div>

      {/* Level + Badges */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Level {level} — {xpToNext} XP to Next Level</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={((500 - xpToNext) / 500) * 100} className="h-3" />
            {strongestSubject.postCount > 0 && (
              <p className="text-xs text-muted-foreground mt-3">
                Strongest subject: <span className="font-semibold text-primary">{strongestSubject.title}</span> ({strongestSubject.avgPost}% avg)
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Trophy className="w-4 h-4 text-amber-500" /> Earned Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            {badges.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {badges.map(b => (
                  <Badge key={b} className="px-3 py-1.5 text-sm bg-amber-100 text-amber-800 hover:bg-amber-100 border-none">
                    🏆 {b}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">Complete topics and maintain streaks to earn badges.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Subject Mastery Bars */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Subject Mastery Overview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {Object.entries(subjectStats).map(([slug, stat]) => {
            const completionPct = stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0;
            const masteryPct = stat.total > 0 ? Math.round((stat.mastered / stat.total) * 100) : 0;
            return (
              <div key={slug} className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold">{stat.title}</span>
                  <span className="text-xs text-muted-foreground">{stat.completed}/{stat.total} topics · {stat.mastered} mastered · avg {stat.postCount > 0 ? stat.avgPost : '--'}%</span>
                </div>
                <div className="flex gap-1">
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full bg-blue-400 transition-all" style={{ width: `${completionPct}%` }} />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Completed {completionPct}%</p>
                  </div>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
                      <div className="h-full bg-green-500 transition-all" style={{ width: `${masteryPct}%` }} />
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Mastered {masteryPct}%</p>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Charts Row */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Pre vs Post Test Improvement</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 50 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 10 }} interval={0} angle={-35} textAnchor="end" height={60} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} />
                    <Tooltip formatter={(v, name) => [`${v}%`, name === 'pre' ? 'Pre-test' : name === 'post' ? 'Post-test' : 'Improvement']} />
                    <Bar dataKey="pre" name="Pre-test" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="post" name="Post-test" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[260px] flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                <div className="text-center">
                  <BarChart3 className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Take pre and post tests to see your improvement chart.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Subject Radar — Avg Post Score</CardTitle>
          </CardHeader>
          <CardContent>
            {radarData.some(d => d.score > 0) ? (
              <div className="h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11 }} />
                    <Radar name="Avg Score" dataKey="score" stroke="#2563eb" fill="#2563eb" fillOpacity={0.3} />
                    <Tooltip formatter={(v) => [`${v}%`]} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[260px] flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                <div className="text-center">
                  <Target className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Complete post-tests to see your radar chart.</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Topic Mastery Map + Weak Areas */}
      <div className="grid md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Topic Mastery Map</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {subjectsData.map(sub => (
                <div key={sub.slug}>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">{sub.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {sub.units.flatMap(u => u.topics).map(t => {
                      const p = progress[t.slug];
                      const ml = p?.masteryLevel;
                      const bg = ml === 'mastered' ? 'bg-green-100 text-green-800 border-green-200' :
                                 ml === 'good' ? 'bg-blue-100 text-blue-800 border-blue-200' :
                                 ml === 'developing' ? 'bg-amber-100 text-amber-800 border-amber-200' :
                                 ml === 'weak' ? 'bg-red-100 text-red-800 border-red-200' :
                                 'bg-gray-100 text-gray-500 border-gray-200';
                      return (
                        <Link key={t.slug} href={`/topic/${sub.slug}/${t.slug}`}>
                          <span className={`text-xs px-2 py-1 rounded-md border cursor-pointer hover:opacity-80 transition-opacity ${bg}`}>
                            {t.title}
                            {p?.postScore !== null && p?.postScore !== undefined ? ` ${p.postScore}%` : ''}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-3 mt-2 pt-2 border-t border-border">
                {[['bg-green-100 text-green-800', 'Mastered'], ['bg-blue-100 text-blue-800', 'Good'], ['bg-amber-100 text-amber-800', 'Developing'], ['bg-red-100 text-red-800', 'Weak'], ['bg-gray-100 text-gray-500', 'Not Started']].map(([cls, label]) => (
                  <span key={label} className={`text-xs px-2 py-0.5 rounded ${cls}`}>{label}</span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-100 bg-red-50/30">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base text-red-800">
              <AlertTriangle className="w-4 h-4" /> Weak Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {weakTopics.length > 0 ? (
              <ul className="space-y-2">
                {weakTopics.slice(0, 8).map((wt, i) => (
                  <li key={i}>
                    <Link href={`/topic/${wt.subjectSlug}/${wt.slug}`}>
                      <div className="p-2.5 bg-white rounded-lg border border-red-100 text-sm font-medium hover:border-red-300 transition-colors cursor-pointer">
                        {wt.title}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No weak areas yet. Keep going!</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quiz Attempt History */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Recent Quiz Completions</CardTitle>
        </CardHeader>
        <CardContent>
          {sortedHistory.length > 0 ? (
            <div className="divide-y divide-border">
              {sortedHistory.map((h, i) => (
                <div key={i} className="py-3 flex items-center justify-between">
                  <div>
                    <Link href={`/topic/${h.subjectSlug}/${h.slug}`}>
                      <span className="font-medium text-sm hover:text-primary cursor-pointer">{h.title}</span>
                    </Link>
                    <div className="text-xs text-muted-foreground mt-0.5">{h.attempts} attempt{h.attempts !== 1 ? 's' : ''}</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={`text-xs ${h.masteryLevel === 'mastered' ? 'bg-green-100 text-green-800' : h.masteryLevel === 'good' ? 'bg-blue-100 text-blue-800' : h.masteryLevel === 'developing' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800'} border-none capitalize`}>
                      {h.masteryLevel}
                    </Badge>
                    <span className={`font-bold text-sm tabular-nums ${h.postScore >= 80 ? 'text-green-600' : h.postScore >= 60 ? 'text-amber-600' : 'text-red-600'}`}>
                      {h.postScore}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Complete post-tests to see your attempt history here.</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center gap-2">
            <Bookmark className="w-4 h-4 text-amber-500" />
            Bookmarked Viva Questions
            {bookmarkCount > 0 && (
              <Badge className="ml-1 bg-amber-100 text-amber-800 border-none text-xs">{bookmarkCount}</Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {bookmarks.length > 0 ? (
            <div className="space-y-3">
              {bookmarks.map(bm => (
                <div key={bm.id} className="rounded-xl border border-border bg-amber-50/40 p-4 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-foreground">Q: {bm.question}</p>
                      <p className="text-sm text-muted-foreground mt-1"><span className="font-semibold text-primary mr-1">A:</span>{bm.answer}</p>
                    </div>
                    <button
                      onClick={() => removeBookmark(bm.id)}
                      title="Remove bookmark"
                      className="p-1.5 rounded-md text-gray-300 hover:text-red-500 transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <Link href={`/topic/${bm.subjectSlug}/${bm.topicSlug}`}>
                      <span className="text-xs font-medium text-primary hover:underline cursor-pointer">{bm.topicTitle}</span>
                    </Link>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs text-muted-foreground">{bm.subjectTitle}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <Bookmark className="w-10 h-10 mx-auto mb-2 opacity-20" />
              <p className="text-sm">No bookmarks yet. Tap the bookmark icon on any viva question to save it here.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
