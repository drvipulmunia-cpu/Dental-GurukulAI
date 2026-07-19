import { useState } from "react";
import { Link } from "wouter";
import { subjectsData } from "@/data/subjects";
import { useProgress } from "@/hooks/useProgress";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VivaPreviewModal } from "@/components/VivaPreviewModal";
import { ChevronDown, ChevronUp, Clock, Star, PlayCircle, BookOpen, Mic } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Subjects() {
  const { progress } = useProgress();
  const [expandedSubject, setExpandedSubject] = useState<string | null>(subjectsData[0].slug);
  const [vivaModal, setVivaModal] = useState<{ topicTitle: string; subjectTitle: string } | null>(null);

  const getSubjectProgress = (subjectSlug: string) => {
    const subject = subjectsData.find(s => s.slug === subjectSlug);
    if (!subject) return 0;
    let total = 0;
    let completed = 0;
    subject.units.forEach(u => {
      u.topics.forEach(t => {
        total++;
        if (progress[t.slug]?.completed) completed++;
      });
    });
    return total === 0 ? 0 : Math.round((completed / total) * 100);
  };

  return (
    <div className="p-6 md:p-10 max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Subjects</h1>
        <p className="text-muted-foreground mt-1">Master your curriculum unit by unit.</p>
      </div>

      <div className="space-y-4">
        {subjectsData.map((subject) => {
          const isExpanded = expandedSubject === subject.slug;
          const percent = getSubjectProgress(subject.slug);

          return (
            <Card key={subject.slug} className="overflow-hidden">
              {/* Subject Header */}
              <div
                className="p-6 cursor-pointer hover:bg-gray-50 transition-colors select-none"
                onClick={() => setExpandedSubject(isExpanded ? null : subject.slug)}
                data-testid={`subject-${subject.slug}`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2.5 rounded-xl">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <h2 className="text-xl font-bold">{subject.title}</h2>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="gap-1.5 text-rose-600 border-rose-200 hover:bg-rose-50 hover:border-rose-300"
                      onClick={(e) => {
                        e.stopPropagation();
                        setVivaModal({ topicTitle: subject.title, subjectTitle: subject.title });
                      }}
                    >
                      <Mic className="w-3.5 h-3.5" /> Practise Viva
                    </Button>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-muted-foreground" /> : <ChevronDown className="w-5 h-5 text-muted-foreground" />}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <Progress value={percent} className="h-2" />
                  </div>
                  <span className="text-sm font-medium text-muted-foreground w-12 text-right">
                    {percent}%
                  </span>
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <div className="border-t border-border bg-gray-50/50 p-6 space-y-8">
                  {subject.units.map((unit) => (
                    <div key={unit.id} className="space-y-4">
                      <div className="flex items-center justify-between px-1">
                        <h3 className="font-semibold text-lg text-foreground">{unit.title}</h3>
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1.5 text-rose-600 border-rose-200 hover:bg-rose-50 hover:border-rose-300"
                          onClick={() => setVivaModal({ topicTitle: unit.title, subjectTitle: subject.title })}
                        >
                          <Mic className="w-3.5 h-3.5" /> Practise Viva
                        </Button>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {unit.topics.map((topic) => {
                          const tProg = progress[topic.slug];
                          const isMastered = tProg?.masteryLevel === 'mastered';
                          const isCompleted = tProg?.completed;

                          return (
                            <Link key={topic.slug} href={`/topic/${subject.slug}/${topic.slug}`}>
                              <div className={cn(
                                "bg-white p-5 rounded-xl border transition-all cursor-pointer h-full flex flex-col group hover:shadow-md",
                                isMastered ? "border-green-200" : isCompleted ? "border-primary/20" : "border-border hover:border-primary/40"
                              )}>
                                <div className="flex justify-between items-start mb-3">
                                  <div className="flex gap-2">
                                    <Badge variant={
                                      topic.difficulty === 'easy' ? 'secondary' :
                                      topic.difficulty === 'medium' ? 'default' : 'destructive'
                                    } className={cn(
                                      topic.difficulty === 'easy' && "bg-green-100 text-green-800 hover:bg-green-100",
                                      topic.difficulty === 'medium' && "bg-blue-100 text-blue-800 hover:bg-blue-100",
                                      topic.difficulty === 'hard' && "bg-red-100 text-red-800 hover:bg-red-100"
                                    )}>
                                      {topic.difficulty}
                                    </Badge>
                                    {topic.highYield && (
                                      <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100 border-none px-1.5 flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> HY
                                      </Badge>
                                    )}
                                  </div>
                                  {isMastered && (
                                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Mastered</Badge>
                                  )}
                                </div>

                                <h4 className="font-bold text-base mb-2 group-hover:text-primary transition-colors">{topic.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2 mb-4 flex-1">
                                  {topic.shortDescription}
                                </p>

                                <div className="flex items-center justify-between text-xs text-muted-foreground mt-auto pt-4 border-t border-gray-100">
                                  <div className="flex items-center gap-2.5">
                                    <div className="flex items-center gap-1.5">
                                      <Clock className="w-3.5 h-3.5" /> {topic.estimatedMinutes} mins
                                    </div>
                                    {topic.vivaQuestions.length > 0 && (
                                      <div className="flex items-center gap-1 bg-rose-50 text-rose-600 border border-rose-200 rounded-full px-1.5 py-0.5 font-medium">
                                        <Mic className="w-3 h-3" />
                                        {topic.vivaQuestions.length} Q
                                      </div>
                                    )}
                                  </div>
                                  <div className="flex items-center gap-1.5 font-medium text-primary">
                                    {isCompleted ? "Review" : "Start"} <PlayCircle className="w-4 h-4" />
                                  </div>
                                </div>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {vivaModal && (
        <VivaPreviewModal
          open={!!vivaModal}
          onOpenChange={(open) => { if (!open) setVivaModal(null); }}
          topicTitle={vivaModal.topicTitle}
          subjectTitle={vivaModal.subjectTitle}
        />
      )}
    </div>
  );
}
