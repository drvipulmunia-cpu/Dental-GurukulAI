import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { PlayCircle, Hash } from "lucide-react";

const QUESTION_COUNTS = [5, 7, 10];

interface VivaPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  topicTitle: string;
  subjectTitle?: string;
  sampleQuestions?: { q: string }[];
}

export function VivaPreviewModal({ open, onOpenChange, topicTitle, subjectTitle, sampleQuestions }: VivaPreviewModalProps) {
  const [selectedQuestionCount, setSelectedQuestionCount] = useState(5);
  const [, navigate] = useLocation();

  const handleBegin = () => {
    onOpenChange(false);
    const params = new URLSearchParams({
      topic: topicTitle,
      ...(subjectTitle ? { subject: subjectTitle } : {}),
      questions: String(selectedQuestionCount),
      autostart: "true",
    });
    navigate(`/viva?${params.toString()}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
            <p className="font-semibold text-foreground text-base">{topicTitle}</p>
            {subjectTitle && subjectTitle !== topicTitle && (
              <p className="text-sm text-muted-foreground mt-0.5">{subjectTitle}</p>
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

          {sampleQuestions && sampleQuestions.length > 0 && (
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Sample questions
              </p>
              <ol className="space-y-2">
                {sampleQuestions.slice(0, 3).map((vq, idx) => (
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
          <Button variant="outline" className="flex-1" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button className="flex-1 gap-2" onClick={handleBegin}>
            <PlayCircle className="w-4 h-4" /> Begin
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
