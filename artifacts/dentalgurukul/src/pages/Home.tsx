import { useState } from "react";
import { Link } from "wouter";
import { useProgress } from "@/hooks/useProgress";
import { useUser } from "@/context/UserContext";
import { getAllTopics, getTopic } from "@/data/subjects";
import { useAiAsk } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Flame, Star, BrainCircuit, ChevronRight, Sparkles } from "lucide-react";
import { format, isToday, isPast } from "date-fns";

export default function Home() {
  const { user } = useUser();
  const { streak, xp, progress } = useProgress();
  const [aiQuery, setAiQuery] = useState("");
  const askMutation = useAiAsk();
  const [aiResponse, setAiResponse] = useState<string | null>(null);

  const handleAiSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiQuery.trim()) return;
    askMutation.mutate({
      data: {
        question: aiQuery,
        mode: "simple",
      }
    }, {
      onSuccess: (data) => {
        setAiResponse(data.response);
      }
    });
  };

  const topics = getAllTopics();
  
  // Find last opened
  const lastOpenedSlug = Object.entries(progress)
    .filter(([_, p]) => p.lastOpenedAt)
    .sort((a, b) => new Date(b[1].lastOpenedAt!).getTime() - new Date(a[1].lastOpenedAt!).getTime())[0]?.[0];
  
  const lastOpenedTopic = lastOpenedSlug ? getTopic(
    topics.find(t => t.slug === lastOpenedSlug)?.subjectSlug || "",
    lastOpenedSlug
  ) : null;

  // Find due revisions
  const dueRevisions = Object.entries(progress)
    .filter(([_, p]) => p.completed && p.postScore !== null)
    .map(([slug, p]) => {
      const topic = topics.find(t => t.slug === slug);
      // Rough mock of due date
      const isDue = p.revisedAt ? isPast(new Date(new Date(p.revisedAt).getTime() + 3*24*60*60*1000)) : false;
      return { topic, isDue };
    })
    .filter(x => x.isDue && x.topic)
    .slice(0, 3);

  const recommendedTopics = topics.filter(t => !progress[t.slug]?.completed).slice(0, 2);

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Welcome back, {user?.name || "Student"}
          </h1>
          <p className="text-muted-foreground mt-1">Let's continue your BDS journey.</p>
        </div>
        <div className="flex items-center gap-4 bg-white p-3 rounded-2xl shadow-sm border border-border">
          <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 rounded-xl">
            <Flame className="w-5 h-5 text-amber-500" />
            <span className="font-bold text-amber-700">{streak} Day Streak</span>
          </div>
          <div className="w-px h-6 bg-border"></div>
          <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-xl">
            <Star className="w-5 h-5 text-primary" />
            <span className="font-bold text-primary">{xp} XP</span>
          </div>
        </div>
      </header>

      {/* AI Quick Ask */}
      <Card className="border-violet-200 shadow-sm overflow-hidden bg-gradient-to-r from-violet-50 to-white">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="bg-violet-100 p-3 rounded-xl shrink-0 mt-1">
              <BrainCircuit className="w-6 h-6 text-violet-600" />
            </div>
            <div className="flex-1 w-full">
              <h3 className="font-bold text-lg text-violet-900 mb-1">Quick AI Help</h3>
              <p className="text-sm text-violet-700 mb-4">Confused about a concept? Ask the AI tutor.</p>
              
              <form onSubmit={handleAiSubmit} className="flex gap-2">
                <Input 
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  placeholder="E.g., What is the difference between enamel and dentin?"
                  className="bg-white border-violet-200 focus-visible:ring-violet-500"
                  data-testid="input-quick-ask"
                />
                <Button 
                  type="submit" 
                  disabled={askMutation.isPending}
                  className="bg-violet-600 hover:bg-violet-700 text-white"
                  data-testid="btn-quick-ask"
                >
                  {askMutation.isPending ? <Sparkles className="w-4 h-4 animate-spin" /> : "Ask"}
                </Button>
              </form>

              {aiResponse && (
                <div className="mt-4 p-4 bg-white rounded-xl border border-violet-100 text-sm text-foreground">
                  <div className="font-semibold text-violet-800 mb-1 flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> AI Tutor says:
                  </div>
                  <p>{aiResponse}</p>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Continue Learning */}
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Continue Learning
          </h2>
          {lastOpenedTopic ? (
            <Link href={`/topic/${lastOpenedTopic.subjectSlug}/${lastOpenedTopic.slug}`}>
              <Card className="hover:border-primary/50 transition-colors cursor-pointer group">
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-primary mb-1">{lastOpenedTopic.subjectTitle}</p>
                    <h3 className="font-bold text-lg">{lastOpenedTopic.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1 line-clamp-1">{lastOpenedTopic.shortDescription}</p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-full group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ) : (
            <Card>
              <CardContent className="p-6 text-center text-muted-foreground">
                You haven't started any topics yet.
                <div className="mt-4">
                  <Link href="/subjects">
                    <Button variant="outline">Browse Subjects</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}

          <h2 className="text-xl font-bold mt-8 mb-4">Recommended Next</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {recommendedTopics.map(t => (
              <Link key={t.slug} href={`/topic/${t.subjectSlug}/${t.slug}`}>
                <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
                  <CardContent className="p-5 flex flex-col h-full justify-between gap-4">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-medium px-2 py-1 bg-gray-100 rounded-md text-muted-foreground">
                          {t.subjectTitle}
                        </span>
                        {t.highYield && <Star className="w-4 h-4 text-amber-500 fill-amber-500" />}
                      </div>
                      <h4 className="font-bold">{t.title}</h4>
                    </div>
                    <div className="flex items-center text-sm text-primary font-medium">
                      Start <ChevronRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Due Revisions */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Today's Revisions</h2>
          <Card className="bg-amber-50/50 border-amber-100">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg text-amber-900">Due for review</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {dueRevisions.length > 0 ? (
                dueRevisions.map((rev, i) => (
                  <Link key={i} href={`/flashcards/${rev.topic?.subjectSlug}/${rev.topic?.slug}`}>
                    <div className="bg-white p-3 rounded-lg border border-amber-100 hover:border-amber-300 transition-colors cursor-pointer">
                      <p className="font-medium text-sm">{rev.topic?.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{rev.topic?.subjectTitle}</p>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="text-center p-4 bg-white rounded-lg border border-amber-100">
                  <p className="text-sm text-muted-foreground">You're all caught up!</p>
                </div>
              )}
              {dueRevisions.length > 0 && (
                <Button variant="outline" className="w-full mt-2 text-amber-700 border-amber-200 hover:bg-amber-100">
                  Review All
                </Button>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
