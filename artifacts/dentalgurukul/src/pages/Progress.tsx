import { useProgress } from "@/hooks/useProgress";
import { subjectsData } from "@/data/subjects";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Flame, Star, Trophy, Target, BookOpen, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function ProgressDashboard() {
  const { progress, xp, streak, getBadges } = useProgress();

  const badges = getBadges();

  // Calculate mastery stats
  let masteredCount = 0;
  let totalAttempted = 0;
  const weakTopics: { title: string; slug: string }[] = [];
  
  const chartData: any[] = [];

  subjectsData.forEach(sub => {
    sub.units.forEach(u => {
      u.topics.forEach(t => {
        const p = progress[t.slug];
        if (p) {
          totalAttempted++;
          if (p.masteryLevel === 'mastered') masteredCount++;
          if (p.masteryLevel === 'weak') weakTopics.push({ title: t.title, slug: t.slug });
          
          if (p.preScore !== null && p.postScore !== null && chartData.length < 5) {
            chartData.push({
              name: t.title.substring(0, 15) + "...",
              pre: p.preScore,
              post: p.postScore,
            });
          }
        }
      });
    });
  });

  const level = Math.floor(xp / 500) + 1;
  const xpToNext = 500 - (xp % 500);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Progress & Insights</h1>
        <p className="text-muted-foreground mt-1">Track your growth and identify areas for improvement.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-amber-50 to-white border-amber-100">
          <CardContent className="p-6 flex flex-col items-center justify-center text-center">
            <Flame className="w-8 h-8 text-amber-500 mb-2" />
            <div className="text-3xl font-bold text-amber-600">{streak}</div>
            <div className="text-sm font-medium text-amber-800">Day Streak</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-100">
          <CardContent className="p-6 flex flex-col items-center justify-center text-center">
            <Star className="w-8 h-8 text-blue-500 mb-2" />
            <div className="text-3xl font-bold text-blue-600">{xp}</div>
            <div className="text-sm font-medium text-blue-800">Total XP</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-50 to-white border-green-100">
          <CardContent className="p-6 flex flex-col items-center justify-center text-center">
            <Target className="w-8 h-8 text-green-500 mb-2" />
            <div className="text-3xl font-bold text-green-600">{masteredCount}</div>
            <div className="text-sm font-medium text-green-800">Topics Mastered</div>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-violet-50 to-white border-violet-100">
          <CardContent className="p-6 flex flex-col items-center justify-center text-center">
            <BookOpen className="w-8 h-8 text-violet-500 mb-2" />
            <div className="text-3xl font-bold text-violet-600">{totalAttempted}</div>
            <div className="text-sm font-medium text-violet-800">Topics Started</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Level {level}</CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={((500 - xpToNext) / 500) * 100} className="h-4 mb-2" />
            <p className="text-sm text-muted-foreground text-right">{xpToNext} XP to Level {level + 1}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-500" /> Earned Badges
            </CardTitle>
          </CardHeader>
          <CardContent>
            {badges.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {badges.map(b => (
                  <Badge key={b} variant="secondary" className="px-3 py-1.5 text-sm bg-amber-100 text-amber-800 hover:bg-amber-100">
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

      <div className="grid md:grid-cols-3 gap-8">
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Pre vs Post Test Improvement</CardTitle>
          </CardHeader>
          <CardContent>
            {chartData.length > 0 ? (
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <XAxis dataKey="name" tick={{ fontSize: 12 }} interval={0} angle={-45} textAnchor="end" height={60} />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="pre" name="Pre-test" fill="#94a3b8" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="post" name="Post-test" fill="#16a34a" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[300px] flex items-center justify-center text-muted-foreground border-2 border-dashed rounded-xl">
                Take pre and post tests to see your improvement.
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-red-100 bg-red-50/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-800">
              <AlertTriangle className="w-5 h-5" /> Weak Areas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {weakTopics.length > 0 ? (
              <ul className="space-y-3">
                {weakTopics.map((wt, i) => (
                  <li key={i} className="p-3 bg-white rounded-lg border border-red-100 text-sm font-medium">
                    {wt.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No weak areas identified yet. Great job!</p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
