import { useState } from "react";
import { useLocation } from "wouter";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";

const YEARS = ["BDS 1", "BDS 2", "BDS 3", "BDS 4", "Intern", "NEET MDS"];
const GOALS = ["Pass Univ Exams", "Top University", "NEET MDS Prep", "Clinical Mastery"];
const SUBJECTS = ["Dental Anatomy", "Dental Histology", "Oral Pathology", "Prosthodontics", "Oral Surgery", "Orthodontics"];

export default function Onboarding() {
  const { updateOnboarding } = useUser();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    year: "",
    examGoal: "",
    confidence: 50,
    weakSubjects: [] as string[],
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
    else {
      updateOnboarding(data);
      setLocation("/home");
    }
  };

  const toggleSubject = (sub: string) => {
    setData(prev => ({
      ...prev,
      weakSubjects: prev.weakSubjects.includes(sub)
        ? prev.weakSubjects.filter(s => s !== sub)
        : [...prev.weakSubjects, sub]
    }));
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white px-4">
      <div className="w-full max-w-xl">
        <div className="mb-8">
          <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
          <p className="text-sm text-muted-foreground text-center mt-4">Step {step} of 4</p>
        </div>

        <div className="min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {step === 1 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-center">Where are you in your journey?</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {YEARS.map(y => (
                      <button
                        key={y}
                        onClick={() => setData({ ...data, year: y })}
                        className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                          data.year === y ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/30"
                        }`}
                        data-testid={`btn-year-${y.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        {y}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-center">What's your main goal right now?</h2>
                  <div className="grid gap-4">
                    {GOALS.map(g => (
                      <button
                        key={g}
                        onClick={() => setData({ ...data, examGoal: g })}
                        className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                          data.examGoal === g ? "border-primary bg-primary/5 text-primary" : "border-border hover:border-primary/30"
                        }`}
                        data-testid={`btn-goal-${g.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-8">
                  <h2 className="text-3xl font-bold text-center">How confident are you with your studies?</h2>
                  <div className="pt-8 pb-4 px-4">
                    <Slider 
                      value={[data.confidence]}
                      onValueChange={(val) => setData({ ...data, confidence: val[0] })}
                      max={100}
                      step={1}
                      data-testid="slider-confidence"
                    />
                    <div className="flex justify-between mt-4 text-sm font-medium text-muted-foreground">
                      <span>Struggling</span>
                      <span>Getting there</span>
                      <span>Confident</span>
                    </div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-center">Which subjects need the most work?</h2>
                  <p className="text-center text-muted-foreground">Select all that apply, we'll focus on these.</p>
                  <div className="grid gap-3">
                    {SUBJECTS.map(s => (
                      <label key={s} className="flex items-center space-x-3 p-4 rounded-xl border border-border hover:bg-gray-50 cursor-pointer transition-colors">
                        <Checkbox 
                          checked={data.weakSubjects.includes(s)}
                          onCheckedChange={() => toggleSubject(s)}
                          data-testid={`checkbox-subject-${s.replace(/\s+/g, '-').toLowerCase()}`}
                        />
                        <span className="font-medium">{s}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-between">
          {step > 1 ? (
            <Button variant="ghost" onClick={() => setStep(step - 1)}>Back</Button>
          ) : <div></div>}
          <Button 
            size="lg" 
            onClick={handleNext}
            disabled={
              (step === 1 && !data.year) || 
              (step === 2 && !data.examGoal)
            }
            data-testid="btn-next-step"
          >
            {step === 4 ? "Go to Dashboard" : "Continue"}
          </Button>
        </div>
      </div>
    </div>
  );
}
