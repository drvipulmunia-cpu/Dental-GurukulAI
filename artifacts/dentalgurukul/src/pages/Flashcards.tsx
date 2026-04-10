import { useState, useMemo } from "react";
import { useParams, Link } from "wouter";
import { getTopic } from "@/data/subjects";
import { useProgress } from "@/hooks/useProgress";
import { Button } from "@/components/ui/button";
import { ChevronLeft, RotateCcw, ThumbsUp, ThumbsDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";

export default function Flashcards() {
  const params = useParams();
  const subjectSlug = params.subjectSlug || "";
  const topicSlug = params.topicSlug || "";

  const topic = getTopic(subjectSlug, topicSlug);
  const allCards = topic?.flashcards || [];
  const { getFlashcardQueue, updateFlashcardQueue, addXp } = useProgress();

  const dueIndices = useMemo(
    () => getFlashcardQueue(topicSlug, allCards.length),
    [topicSlug, allCards.length]
  );

  const [sessionIndices, setSessionIndices] = useState<number[]>(dueIndices);
  const [currentPos, setCurrentPos] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [missedIndices, setMissedIndices] = useState<number[]>([]);
  const [knownCount, setKnownCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!topic || allCards.length === 0) return <div className="p-10 text-center">No flashcards available.</div>;

  const totalCards = sessionIndices.length;
  const currentCardIndex = sessionIndices[currentPos];
  const card = allCards[currentCardIndex];

  const handleNext = (known: boolean) => {
    if (!known) {
      setMissedIndices(prev => [...prev, currentCardIndex]);
    } else {
      setKnownCount(c => c + 1);
      addXp(2);
    }

    setIsFlipped(false);
    setTimeout(() => {
      if (currentPos < totalCards - 1) {
        setCurrentPos(p => p + 1);
      } else {
        const newMissed = known ? missedIndices : [...missedIndices, currentCardIndex];
        updateFlashcardQueue(topicSlug, allCards.length, newMissed);
        setFinished(true);
      }
    }, 150);
  };

  const handleRestart = () => {
    const allIndices = Array.from({ length: allCards.length }, (_, i) => i);
    setSessionIndices(allIndices);
    setCurrentPos(0);
    setKnownCount(0);
    setMissedIndices([]);
    setFinished(false);
    setIsFlipped(false);
  };

  const handleStudyMissed = () => {
    if (missedIndices.length === 0) return;
    setSessionIndices([...missedIndices]);
    setCurrentPos(0);
    setKnownCount(0);
    setMissedIndices([]);
    setFinished(false);
    setIsFlipped(false);
  };

  if (finished) {
    const score = Math.round((knownCount / totalCards) * 100);
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-border text-center max-w-sm w-full">
          <div className="text-5xl mb-4">{score >= 80 ? '🏆' : score >= 60 ? '👍' : '💪'}</div>
          <h2 className="text-2xl font-bold mb-2">Deck Completed!</h2>
          <p className="text-muted-foreground mb-2">
            You knew <strong>{knownCount}</strong> out of <strong>{totalCards}</strong> cards.
          </p>
          <p className="text-sm font-semibold mb-6" style={{ color: score >= 80 ? '#16a34a' : score >= 60 ? '#2563eb' : '#dc2626' }}>
            {score}% — {score >= 80 ? 'Excellent!' : score >= 60 ? 'Good work' : 'Keep practicing'}
          </p>
          {missedIndices.length > 0 && (
            <div className="mb-3 text-sm text-amber-700 bg-amber-50 rounded-lg p-3">
              {missedIndices.length} card(s) added to your next session for spaced repetition.
            </div>
          )}
          <div className="space-y-3">
            {missedIndices.length > 0 && (
              <Button
                className="w-full bg-amber-500 hover:bg-amber-600"
                onClick={handleStudyMissed}
              >
                Study Missed Cards ({missedIndices.length})
              </Button>
            )}
            <Button className="w-full" onClick={handleRestart}>
              <RotateCcw className="w-4 h-4 mr-2" /> Study All Again
            </Button>
            <Link href={`/topic/${subjectSlug}/${topicSlug}`}>
              <Button variant="outline" className="w-full">Back to Topic</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="p-4 bg-white border-b border-border flex items-center justify-between">
        <Link href={`/topic/${subjectSlug}/${topicSlug}`}>
          <Button variant="ghost" size="sm" className="gap-1">
            <ChevronLeft className="w-4 h-4" /> Back
          </Button>
        </Link>
        <div className="font-medium text-sm">
          {currentPos + 1} / {totalCards}
          {totalCards < allCards.length && (
            <span className="ml-1 text-xs text-amber-600">(due cards)</span>
          )}
        </div>
        <div className="w-[70px]"></div>
      </header>

      <div className="p-4 max-w-xl mx-auto w-full pt-8">
        <Progress value={(currentPos / totalCards) * 100} className="mb-8" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center p-4 pb-20">
        <div
          className="relative w-full max-w-md aspect-[4/3] perspective-1000 cursor-pointer"
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div
            className="w-full h-full relative preserve-3d"
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="absolute inset-0 backface-hidden bg-white rounded-3xl shadow-md border-2 border-border flex flex-col p-8 items-center justify-center text-center">
              <span className="absolute top-4 left-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">Question</span>
              <h3 className="text-2xl font-bold leading-relaxed">{card.front}</h3>
              <p className="absolute bottom-6 text-sm text-muted-foreground">Tap to flip</p>
            </div>

            <div className="absolute inset-0 backface-hidden bg-primary/5 rounded-3xl shadow-md border-2 border-primary/20 flex flex-col p-8 items-center justify-center text-center" style={{ transform: "rotateY(180deg)" }}>
              <span className="absolute top-4 left-4 text-xs font-bold text-primary uppercase tracking-widest">Answer</span>
              <div className="text-xl font-medium leading-relaxed">{card.back}</div>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {isFlipped && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-4 mt-12"
            >
              <Button
                size="lg"
                variant="outline"
                className="w-32 h-14 border-red-200 hover:bg-red-50 hover:text-red-700"
                onClick={(e) => { e.stopPropagation(); handleNext(false); }}
              >
                <ThumbsDown className="w-5 h-5 mr-2" /> Again
              </Button>
              <Button
                size="lg"
                className="w-32 h-14 bg-green-600 hover:bg-green-700"
                onClick={(e) => { e.stopPropagation(); handleNext(true); }}
              >
                <ThumbsUp className="w-5 h-5 mr-2" /> Got it
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
