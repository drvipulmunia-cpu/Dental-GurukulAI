import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "wouter";
import { getTopic, subjectsData } from "@/data/subjects";
import { useProgress } from "@/hooks/useProgress";
import { useAiAsk } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ChevronLeft, BrainCircuit, Sparkles, AlertCircle, FileText, CheckCircle2, PlayCircle, BookOpen, Key, Link2, Youtube, MessageCircle, Mic, Hash, Bookmark, BookmarkCheck } from "lucide-react";
import { useBookmarks } from "@/hooks/useBookmarks";
import { Input } from "@/components/ui/input";

const QUESTION_COUNTS = [5, 7, 10];

export default function Topic() {
  const params = useParams();
  const topicSlug = params.topicSlug;
  const subjectSlug = params.subjectSlug;
  const [, navigate] = useLocation();
  
  const { markTopicOpened, getTopicProgress } = useProgress();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [vivaPreviewOpen, setVivaPreviewOpen] = useState(false);
  const [selectedQuestionCount, setSelectedQuestionCount] = useState(5);
  const askMutation = useAiAsk();

  const topic = getTopic(subjectSlug || "", topicSlug || "");
  const subject = subjectsData.find(s => s.slug === subjectSlug);

  useEffect(() => {
    if (topicSlug) {
      markTopicOpened(topicSlug);
    }
  }, [topicSlug]);

  if (!topic || !subject) return <div className="p-10 text-center">Topic not found</div>;

  const tProg = getTopicProgress(topic.slug);

  const handleAskAI = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!aiQuery.trim()) return;
    
    askMutation.mutate({
      data: {
        question: aiQuery,
        mode: "simple",
        topic: topic.title,
        subject: topic.subjectTitle
      }
    }, {
      onSuccess: (data) => setAiResponse(data.response)
    });
  };

  const handleExplainCurrent = () => {
    setAiQuery(`Please explain the core concepts of ${topic.title} in simple terms.`);
    askMutation.mutate({
      data: {
        question: `Explain ${topic.title} simply.`,
        mode: "simple",
        topic: topic.title
      }
    }, {
      onSuccess: (data) => setAiResponse(data.response)
    });
  };

  return (
    <div className="h-screen md:h-auto md:min-h-screen flex flex-col md:flex-row bg-white overflow-hidden md:overflow-visible">
      {/* Left Sidebar (Desktop only) */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-border bg-gray-50 h-screen sticky top-0">
        <div className="p-4 border-b border-border">
          <Link href="/subjects" className="text-sm font-medium text-muted-foreground hover:text-foreground flex items-center gap-1">
            <ChevronLeft className="w-4 h-4" /> Back to Subjects
          </Link>
          <h3 className="font-bold mt-4 text-sm truncate">{subject.title}</h3>
        </div>
        <ScrollArea className="flex-1">
          <div className="p-3 space-y-6">
            {subject.units.map(u => (
              <div key={u.id}>
                <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">{u.title}</h4>
                <div className="space-y-1">
                  {u.topics.map(t => {
                    const isActive = t.slug === topicSlug;
                    return (
                      <Link key={t.slug} href={`/topic/${subject.slug}/${t.slug}`}>
                        <div className={`px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                          isActive ? "bg-primary/10 text-primary font-medium" : "text-foreground hover:bg-gray-100"
                        }`}>
                          {t.title}
                        </div>
                      </Link>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Center Content */}
      <main className="flex-1 flex flex-col h-full md:h-auto relative">
        <div className="lg:hidden p-4 border-b border-border flex items-center gap-2 bg-white sticky top-0 z-10">
          <Link href="/subjects">
            <Button variant="ghost" size="icon" className="h-8 w-8"><ChevronLeft className="w-5 h-5" /></Button>
          </Link>
          <span className="font-medium text-sm truncate">{topic.title}</span>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-6 md:p-10 max-w-3xl mx-auto space-y-10 pb-32">
            
            <header>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold tracking-wide uppercase">
                  {topic.subjectTitle}
                </span>
                {topic.highYield && (
                  <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 text-xs font-bold tracking-wide uppercase flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> High Yield
                  </span>
                )}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{topic.title}</h1>
              <p className="text-lg text-muted-foreground">{topic.shortDescription}</p>
            </header>

            {/* Test Actions */}
            <div className="flex flex-wrap gap-4 p-4 bg-gray-50 rounded-2xl border border-border">
              <div className="flex-1 min-w-[200px]">
                <p className="text-sm font-medium mb-2">Assess your knowledge</p>
                <div className="flex gap-3">
                  <Link href={`/quiz/${subject.slug}/${topic.slug}/pretest`}>
                    <Button variant={tProg.preScore !== null ? "outline" : "default"} className="w-full sm:w-auto">
                      {tProg.preScore !== null ? `Pre-test: ${tProg.preScore}%` : "Take Pre-test"}
                    </Button>
                  </Link>
                  <Link href={`/quiz/${subject.slug}/${topic.slug}/posttest`}>
                    <Button variant={tProg.postScore !== null ? "outline" : "secondary"} className="w-full sm:w-auto bg-green-100 text-green-800 hover:bg-green-200 border-none">
                      {tProg.postScore !== null ? `Post-test: ${tProg.postScore}%` : "Take Post-test"}
                    </Button>
                  </Link>
                </div>
              </div>
              
              <div className="flex-1 min-w-[150px] border-l border-border pl-4">
                <p className="text-sm font-medium mb-2">Active Recall</p>
                <Link href={`/flashcards/${subject.slug}/${topic.slug}`}>
                  <Button variant="outline" className="w-full sm:w-auto flex items-center gap-2">
                    <FileText className="w-4 h-4" /> Flashcards
                  </Button>
                </Link>
              </div>

              <div className="flex-1 min-w-[150px] border-l border-border pl-4">
                <p className="text-sm font-medium mb-2">AI Study Session</p>
                <Link href={`/ai-tutor?topic=${encodeURIComponent(topic.title)}&subject=${encodeURIComponent(topic.subjectTitle)}`}>
                  <Button className="w-full sm:w-auto flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white">
                    <MessageCircle className="w-4 h-4" /> Ask AI Mentor
                  </Button>
                </Link>
              </div>

              <div className="flex-1 min-w-[150px] border-l border-border pl-4">
                <p className="text-sm font-medium mb-2">Oral Exam Practice</p>
                <Link href={`/viva?topic=${encodeURIComponent(topic.title)}&subject=${encodeURIComponent(topic.subjectTitle)}`}>
                  <Button className="w-full sm:w-auto flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white">
                    <Mic className="w-4 h-4" /> Start Viva
                  </Button>
                </Link>
              </div>
            </div>

            {/* Content Sections */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-border pb-2">
                <CheckCircle2 className="w-6 h-6 text-green-600" /> Learning Objectives
              </h2>
              <ul className="space-y-2">
                {topic.learningObjectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-border pb-2">
                <BookOpen className="w-6 h-6 text-blue-600" /> Detailed Notes
              </h2>
              <div 
                className="prose prose-blue max-w-none prose-headings:font-bold prose-p:text-foreground prose-a:text-primary"
                dangerouslySetInnerHTML={{ __html: topic.notes }}
              />
            </section>

            {/* YouTube Video Slot */}
            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-border pb-2">
                <Youtube className="w-6 h-6 text-red-600" /> Video Reference
              </h2>
              <div className="aspect-video rounded-xl overflow-hidden border border-border bg-gray-100 flex flex-col items-center justify-center gap-3 text-muted-foreground">
                <Youtube className="w-12 h-12 text-red-400" />
                <p className="text-sm font-medium">Video lecture for <strong>{topic.title}</strong></p>
                <a
                  href={`https://www.youtube.com/results?search_query=dental+${encodeURIComponent(topic.title)}+lecture+BDS`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary underline"
                >
                  Search YouTube →
                </a>
              </div>
            </section>

            {/* Key Definitions */}
            {topic.keyPoints.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-border pb-2">
                  <Key className="w-6 h-6 text-violet-600" /> Key Definitions
                </h2>
                <div className="grid sm:grid-cols-2 gap-3">
                  {topic.keyPoints.map((kp, i) => (
                    <div key={i} className="p-3 bg-violet-50 rounded-lg border border-violet-100 text-sm text-violet-900">
                      <span className="font-bold text-violet-700 mr-2">{i + 1}.</span>{kp}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Related Topics */}
            {topic.relatedTopics.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-xl font-bold flex items-center gap-2 border-b border-border pb-2">
                  <Link2 className="w-5 h-5 text-blue-600" /> Related Topics
                </h2>
                <div className="flex flex-wrap gap-2">
                  {topic.relatedTopics.map((rt, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-800 text-sm font-medium">
                      {rt}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {(topic.mnemonics.length > 0 || topic.keyPoints.length > 0) && (
              <div className="grid sm:grid-cols-2 gap-6">
                {topic.keyPoints.length > 0 && (
                  <Card className="bg-blue-50/50 border-blue-100">
                    <div className="p-5">
                      <h3 className="font-bold text-blue-900 mb-3">Key Points to Remember</h3>
                      <ul className="space-y-2">
                        {topic.keyPoints.map((kp, i) => (
                          <li key={i} className="text-sm text-blue-800 flex items-start gap-2">
                            <span className="text-blue-500 font-bold">•</span> {kp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                )}
                
                {topic.mnemonics.length > 0 && (
                  <Card className="bg-violet-50/50 border-violet-100">
                    <div className="p-5">
                      <h3 className="font-bold text-violet-900 mb-3 flex items-center gap-2">
                        <Sparkles className="w-4 h-4" /> Mnemonics
                      </h3>
                      <ul className="space-y-3">
                        {topic.mnemonics.map((mn, i) => (
                          <li key={i} className="text-sm text-violet-800 font-medium p-2 bg-white rounded-md border border-violet-100 shadow-sm">
                            {mn}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                )}
              </div>
            )}

            <section className="space-y-4">
              <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-border pb-2">
                <AlertCircle className="w-6 h-6 text-amber-600" /> Clinical Relevance
              </h2>
              <div className="p-5 bg-amber-50 rounded-xl border border-amber-100 text-amber-900">
                {topic.clinicalRelevance}
              </div>
            </section>

            {topic.vivaQuestions.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-2xl font-bold flex items-center gap-2 border-b border-border pb-2">
                  <PlayCircle className="w-6 h-6 text-primary" /> Viva Prep
                </h2>
                <div className="space-y-4">
                  {topic.vivaQuestions.map((vq, i) => {
                    const bookmarked = isBookmarked(vq.q, topic.slug);
                    return (
                      <details key={i} className="group bg-gray-50 border border-border rounded-xl [&_summary::-webkit-details-marker]:hidden">
                        <summary className="flex items-center justify-between p-4 font-medium cursor-pointer list-none text-foreground hover:text-primary transition-colors">
                          <span className="flex-1 pr-2">Q: {vq.q}</span>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={e => {
                                e.preventDefault();
                                toggleBookmark({
                                  question: vq.q,
                                  answer: vq.a,
                                  topicTitle: topic.title,
                                  topicSlug: topic.slug,
                                  subjectSlug: subjectSlug || '',
                                  subjectTitle: topic.subjectTitle || subject.title,
                                });
                              }}
                              title={bookmarked ? 'Remove bookmark' : 'Bookmark this question'}
                              className={`p-1 rounded-md transition-colors ${bookmarked ? 'text-amber-500 hover:text-amber-700' : 'text-gray-300 hover:text-amber-400'}`}
                            >
                              {bookmarked
                                ? <BookmarkCheck className="w-4 h-4" />
                                : <Bookmark className="w-4 h-4" />}
                            </button>
                            <span className="transition group-open:rotate-180">
                              <ChevronLeft className="w-5 h-5 -rotate-90" />
                            </span>
                          </div>
                        </summary>
                        <div className="px-4 pb-4 pt-3 text-muted-foreground text-sm border-t border-border">
                          <span className="font-semibold text-primary mr-2">A:</span>{vq.a}
                        </div>
                      </details>
                    );
                  })}
                </div>
                <div className="flex justify-center pt-2">
                  <Button className="gap-2" onClick={() => setVivaPreviewOpen(true)}>
                    <PlayCircle className="w-4 h-4" /> Start Viva on this topic
                  </Button>
                </div>
              </section>
            )}

            <Dialog open={vivaPreviewOpen} onOpenChange={setVivaPreviewOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2 text-lg">
                    <PlayCircle className="w-5 h-5 text-primary" /> Viva Preview
                  </DialogTitle>
                  <DialogDescription className="text-sm text-muted-foreground">
                    You're about to start a viva session. Review the details below before beginning.
                  </DialogDescription>
                </DialogHeader>

                <div className="space-y-5 py-2">
                  <div className="rounded-xl border border-border bg-primary/5 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">Topic</p>
                    <p className="font-semibold text-foreground text-base">{topic.title}</p>
                    {topic.subjectTitle && (
                      <p className="text-sm text-muted-foreground mt-0.5">{topic.subjectTitle}</p>
                    )}
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1">
                      <Hash className="w-3 h-3" /> Number of questions
                    </p>
                    <div className="flex gap-2">
                      {QUESTION_COUNTS.map((count) => (
                        <button
                          key={count}
                          onClick={() => setSelectedQuestionCount(count)}
                          className={`flex-1 rounded-lg border py-2 text-sm font-medium transition-colors ${
                            selectedQuestionCount === count
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-white text-foreground hover:border-primary/50 hover:bg-primary/5"
                          }`}
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-xl border border-amber-100 bg-amber-50 p-3 text-sm text-amber-800">
                    The AI examiner will ask you <strong>{selectedQuestionCount} questions</strong> on this topic and give real-time feedback after each answer.
                  </div>

                  {topic.vivaQuestions && topic.vivaQuestions.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                        Sample questions
                      </p>
                      <ol className="space-y-2">
                        {topic.vivaQuestions.slice(0, 3).map((vq, idx) => (
                          <li key={idx} className="flex gap-2.5 rounded-lg border border-border bg-muted/40 px-3 py-2.5 text-sm text-foreground">
                            <span className="shrink-0 font-semibold text-primary">{idx + 1}.</span>
                            <span>{vq.q}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-1">
                  <Button variant="outline" className="flex-1" onClick={() => setVivaPreviewOpen(false)}>
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 gap-2"
                    onClick={() => {
                      setVivaPreviewOpen(false);
                      navigate(`/viva?topic=${encodeURIComponent(topic.title)}&subject=${encodeURIComponent(topic.subjectTitle)}&questions=${selectedQuestionCount}&autostart=true`);
                    }}
                  >
                    <PlayCircle className="w-4 h-4" /> Begin
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </ScrollArea>
      </main>

      {/* Right AI Panel (Desktop) */}
      <aside className="hidden xl:flex w-80 flex-col border-l border-border bg-violet-50/30 h-screen sticky top-0">
        <div className="p-5 border-b border-border bg-white flex items-center gap-2">
          <div className="bg-violet-100 p-1.5 rounded-lg">
            <BrainCircuit className="w-5 h-5 text-violet-600" />
          </div>
          <h3 className="font-bold text-violet-900">AI Tutor</h3>
        </div>
        
        <ScrollArea className="flex-1 p-5">
          {aiResponse ? (
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-violet-100 text-sm leading-relaxed prose prose-sm prose-violet">
                {aiResponse}
              </div>
              <Button variant="outline" size="sm" onClick={() => setAiResponse(null)} className="w-full">
                Ask another question
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center p-6 bg-white rounded-2xl border border-violet-100 shadow-sm">
                <Sparkles className="w-8 h-8 text-violet-400 mx-auto mb-3" />
                <h4 className="font-bold text-violet-900 mb-2">Need a simpler explanation?</h4>
                <p className="text-sm text-violet-700 mb-4">I can break down {topic.title} into easier concepts.</p>
                <Button 
                  onClick={handleExplainCurrent} 
                  disabled={askMutation.isPending}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white"
                >
                  {askMutation.isPending ? "Thinking..." : "Explain Simply"}
                </Button>
              </div>

              <div>
                <h4 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">Ask a specific question</h4>
                <form onSubmit={handleAskAI} className="space-y-2">
                  <Input 
                    value={aiQuery}
                    onChange={e => setAiQuery(e.target.value)}
                    placeholder="E.g., What happens if..."
                    className="bg-white"
                  />
                  <Button type="submit" disabled={askMutation.isPending || !aiQuery.trim()} className="w-full">
                    {askMutation.isPending ? "Asking..." : "Ask"}
                  </Button>
                </form>
              </div>
            </div>
          )}
        </ScrollArea>
      </aside>
    </div>
  );
}
