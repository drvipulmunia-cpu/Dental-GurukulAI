import { useState, useEffect, useCallback } from "react";
import { useParams, Link, useLocation } from "wouter";
import { MarkdownMessage } from "@/components/MarkdownMessage";
import { getTopic } from "@/data/subjects";
import { useProgress } from "@/hooks/useProgress";
import { useAiExplainWrongAnswer } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { BrainCircuit, CheckCircle2, XCircle, ChevronRight, Timer } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const QUESTION_TIME_LIMIT = 45;

export default function Quiz() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const subjectSlug = params.subjectSlug || "";
  const topicSlug = params.topicSlug || "";
  const type = (params.type as 'pretest' | 'posttest') || 'pretest';

  const topic = getTopic(subjectSlug, topicSlug);
  const { recordQuizScore, getMasteryLevel } = useProgress();
  const explainMutation = useAiExplainWrongAnswer();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME_LIMIT);
  const [timedOut, setTimedOut] = useState(false);

  if (!topic) return <div>Topic not found</div>;

  const questions = type === 'pretest' ? topic.preTestQuestions : topic.postTestQuestions;
  const currentQ = questions[currentIndex];

  const handleTimeUp = useCallback(() => {
    if (!isAnswered) {
      setIsAnswered(true);
      setSelectedOption(null);
      setTimedOut(true);
    }
  }, [isAnswered]);

  useEffect(() => {
    setTimeLeft(QUESTION_TIME_LIMIT);
    setTimedOut(false);
  }, [currentIndex]);

  useEffect(() => {
    if (isAnswered || isFinished) return;
    if (timeLeft <= 0) {
      handleTimeUp();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(t => t - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, isAnswered, isFinished, handleTimeUp]);

  const handleSelect = (idx: number) => {
    if (isAnswered) return;
    setSelectedOption(idx);
    setIsAnswered(true);
    setTimedOut(false);

    if (idx === currentQ.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setAiExplanation(null);
    } else {
      const finalScore = Math.round((score / questions.length) * 100);
      recordQuizScore(topicSlug, type, finalScore);
      setIsFinished(true);
    }
  };

  const handleAskAi = () => {
    if (selectedOption === null) return;
    explainMutation.mutate({
      data: {
        question: currentQ.question,
        selectedOption: currentQ.options[selectedOption],
        correctOption: currentQ.options[currentQ.correctIndex],
        topic: topic.title,
        explanation: currentQ.explanation
      }
    }, {
      onSuccess: (data) => setAiExplanation(data.response)
    });
  };

  if (isFinished) {
    const finalScorePercentage = Math.round((score / questions.length) * 100);
    const mastery = getMasteryLevel(finalScorePercentage);
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center p-8">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-6"
          >
            <div className="mx-auto w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-3xl font-bold text-primary">{finalScorePercentage}%</span>
            </div>
            <h2 className="text-2xl font-bold mb-2">Quiz Completed!</h2>
            <p className="text-muted-foreground">
              You scored {score} out of {questions.length} correctly.
            </p>
          </motion.div>

          {type === 'posttest' && mastery && (
            <div className="p-4 bg-gray-50 rounded-xl mb-6 border border-border">
              <p className="text-sm text-muted-foreground mb-1">Mastery Level</p>
              <p className={cn(
                "text-xl font-bold capitalize",
                mastery === 'mastered' ? "text-green-600" :
                mastery === 'good' ? "text-blue-600" :
                mastery === 'developing' ? "text-amber-600" : "text-red-600"
              )}>
                {mastery}
              </p>
            </div>
          )}

          <Button 
            className="w-full h-12 text-lg" 
            onClick={() => setLocation(`/topic/${subjectSlug}/${topicSlug}`)}
          >
            Back to Topic
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => setLocation(`/topic/${subjectSlug}/${topicSlug}`)}>
            Quit
          </Button>
          <div className="text-center font-medium">
            <span className="text-muted-foreground">Question {currentIndex + 1}</span>
            <span className="mx-2">/</span>
            <span>{questions.length}</span>
          </div>
          <div className={cn(
            "flex items-center gap-1.5 font-bold tabular-nums px-3 py-1.5 rounded-full text-sm",
            isAnswered
              ? "bg-gray-100 text-muted-foreground"
              : timeLeft <= 10
              ? "bg-red-100 text-red-700 animate-pulse"
              : "bg-amber-50 text-amber-700"
          )}>
            <Timer className="w-4 h-4" />
            {timeLeft}s
          </div>
        </div>

        <Progress value={((currentIndex) / questions.length) * 100} className="mb-8" />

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
                <h2 className="text-xl md:text-2xl font-bold mb-8 leading-snug">
                  {currentQ.question}
                </h2>

                <div className="space-y-3">
                  {currentQ.options.map((opt, idx) => {
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQ.correctIndex;
                    
                    let btnClass = "border-border hover:bg-gray-50";
                    let icon = null;

                    if (isAnswered) {
                      if (isCorrect) {
                        btnClass = "border-green-500 bg-green-50/50 text-green-900";
                        icon = <CheckCircle2 className="w-5 h-5 text-green-500" />;
                      } else if (isSelected) {
                        btnClass = "border-red-500 bg-red-50/50 text-red-900";
                        icon = <XCircle className="w-5 h-5 text-red-500" />;
                      } else {
                        btnClass = "border-border opacity-50";
                      }
                    } else if (isSelected) {
                      btnClass = "border-primary bg-primary/5 text-primary";
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        disabled={isAnswered}
                        className={cn(
                          "w-full p-4 rounded-xl border-2 text-left font-medium transition-all flex items-center justify-between",
                          btnClass
                        )}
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

        {/* Feedback Section */}
        {isAnswered && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="space-y-4"
          >
            <div className={cn(
              "p-5 rounded-2xl border",
              selectedOption === currentQ.correctIndex 
                ? "bg-green-50 border-green-200 text-green-900" 
                : "bg-red-50 border-red-200 text-red-900"
            )}>
              <h3 className="font-bold mb-2 flex items-center gap-2">
                {timedOut ? "Time's Up!" : selectedOption === currentQ.correctIndex ? "Correct!" : "Incorrect"}
              </h3>
              {timedOut && (
                <p className="text-sm mb-2 font-medium">Correct answer: <span className="underline">{currentQ.options[currentQ.correctIndex]}</span></p>
              )}
              <p className="text-sm opacity-90">{currentQ.explanation}</p>
              
              {selectedOption !== null && selectedOption !== currentQ.correctIndex && (
                <div className="mt-4 pt-4 border-t border-red-200/50">
                  {aiExplanation ? (
                    <div className="bg-white p-4 rounded-lg">
                      <div className="font-bold text-violet-700 flex items-center gap-2 mb-3">
                        <BrainCircuit className="w-4 h-4" /> AI Tutor Explanation
                      </div>
                      <MarkdownMessage content={aiExplanation} />
                    </div>
                  ) : (
                    <Button 
                      variant="outline" 
                      onClick={handleAskAi}
                      disabled={explainMutation.isPending}
                      className="bg-white hover:bg-violet-50 text-violet-700 border-violet-200"
                    >
                      {explainMutation.isPending ? "Asking AI..." : "Still confused? Ask AI"}
                    </Button>
                  )}
                </div>
              )}
            </div>

            <Button 
              size="lg" 
              className="w-full h-14 text-lg" 
              onClick={handleNext}
            >
              {currentIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"} <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
