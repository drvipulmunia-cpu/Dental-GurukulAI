import { useState, useEffect, useRef } from "react";
import { useAiAsk } from "@workspace/api-client-react";
import type { AiAskBodyMode } from "@workspace/api-client-react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MarkdownMessage } from "@/components/MarkdownMessage";
import {
  BrainCircuit, Send, Sparkles, User,
  Stethoscope, Lightbulb, Activity, GitCompare, Brain,
  HelpCircle, ChevronDown, ChevronUp, Zap, LayoutList, Mic, Trash2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Link, useSearch } from "wouter";
import { useAiChatHistory } from "@/hooks/useAiChatHistory";
import type { AiMessage } from "@/hooks/useAiChatHistory";

type QuickAction = {
  id: AiAskBodyMode;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  prompt: string;
};

const QUICK_ACTIONS: QuickAction[] = [
  { id: "viva", label: "Viva Mode", icon: User, prompt: "" },
  { id: "mcq", label: "MCQ Focus", icon: LayoutList, prompt: "" },
  { id: "clinic", label: "Clinical", icon: Stethoscope, prompt: "" },
  { id: "diagram", label: "Diagram", icon: Brain, prompt: "" },
  { id: "revision", label: "Rapid Revision", icon: Activity, prompt: "" },
  { id: "simple", label: "Explain Simply", icon: Lightbulb, prompt: "" },
  { id: "mnemonic", label: "Mnemonic", icon: Sparkles, prompt: "" },
  { id: "compare", label: "Compare", icon: GitCompare, prompt: "" },
];

const MODE_LABEL: Record<string, string> = {
  viva: "Viva Mode",
  mcq: "MCQ Focus",
  clinic: "Clinical",
  diagram: "Diagram",
  revision: "Rapid Revision",
  simple: "Simple Explanation",
  mnemonic: "Mnemonic",
  compare: "Compare",
  standard: "",
  exam: "Exam Mode",
  clinical: "Clinical",
};

function QuizCard({ question, answer }: { question: string; answer: string }) {
  const [revealed, setRevealed] = useState(false);
  if (!question) return null;
  return (
    <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50 overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-2 bg-amber-100 border-b border-amber-200">
        <HelpCircle className="w-3.5 h-3.5 text-amber-600" />
        <span className="text-xs font-semibold text-amber-700 uppercase tracking-wide">Quick Recall</span>
      </div>
      <div className="p-3">
        <p className="text-sm font-medium text-amber-900">{question}</p>
        {!revealed ? (
          <button
            onClick={() => setRevealed(true)}
            className="mt-2 text-xs text-amber-700 font-medium flex items-center gap-1 hover:text-amber-900 transition-colors"
          >
            <ChevronDown className="w-3 h-3" /> Reveal answer
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="mt-2 text-sm text-amber-800 bg-amber-100/60 rounded-lg px-3 py-2"
          >
            <div className="flex justify-between items-start gap-2">
              <span>{answer}</span>
              <button
                onClick={() => setRevealed(false)}
                className="shrink-0 text-amber-500 hover:text-amber-700"
              >
                <ChevronUp className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function AiBubble({
  msg,
  onQuickAction,
  currentTopic,
}: {
  msg: AiMessage;
  onQuickAction: (label: string, mode: AiAskBodyMode) => void;
  currentTopic: string;
}) {
  const s = msg.structured;

  const actionLabelToMode: Record<string, AiAskBodyMode> = {
    "viva mode": "viva",
    "viva": "viva",
    "exam points": "exam",
    "mcq": "mcq",
    "mcq mode": "mcq",
    "diagram summary": "diagram",
    "diagram": "diagram",
    "detailed explanation": "standard",
    "detailed version": "standard",
    "clinical": "clinic",
    "clinical relevance": "clinic",
    "revision": "revision",
    "rapid revision": "revision",
    "mnemonic": "mnemonic",
    "compare": "compare",
    "simple": "simple",
  };

  return (
    <div className="p-4 rounded-2xl rounded-bl-sm bg-white border border-border shadow-sm space-y-3">
      <MarkdownMessage content={msg.content} />

      {s?.memory_tip && (
        <div className="flex items-start gap-2 rounded-xl bg-violet-50 border border-violet-200 px-3 py-2.5">
          <Zap className="w-3.5 h-3.5 text-violet-500 mt-0.5 shrink-0" />
          <p className="text-xs text-violet-800 leading-relaxed">
            <span className="font-semibold">Memory tip: </span>{s.memory_tip}
          </p>
        </div>
      )}

      {s?.quiz?.question && (
        <QuizCard question={s.quiz.question} answer={s.quiz.answer ?? ""} />
      )}

      {s?.follow_up && (
        <button
          onClick={() => onQuickAction(s.follow_up!, "standard")}
          className="w-full text-left text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2.5 hover:bg-blue-100 transition-colors leading-relaxed"
        >
          <span className="font-medium text-blue-600">Follow up: </span>
          {s.follow_up}
        </button>
      )}

      {s?.quick_actions && s.quick_actions.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          {s.quick_actions.map((label) => {
            const mode = actionLabelToMode[label.toLowerCase()] ?? "standard";
            return (
              <button
                key={label}
                onClick={() => onQuickAction(currentTopic || label, mode)}
                className="px-3 py-1 text-xs rounded-full bg-gray-100 text-gray-700 hover:bg-violet-100 hover:text-violet-700 border border-gray-200 hover:border-violet-300 transition-colors font-medium"
              >
                {label}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AiTutor() {
  const { user } = useUser();
  const search = useSearch();
  const { messages, addMessage, currentTopic, setCurrentTopic, clearHistory, primeWithTopic } = useAiChatHistory();
  const [input, setInput] = useState("");
  const [activeMode, setActiveMode] = useState<AiAskBodyMode>("standard");
  const scrollRef = useRef<HTMLDivElement>(null);
  const askMutation = useAiAsk();

  useEffect(() => {
    const params = new URLSearchParams(search);
    const topicParam = params.get("topic");
    const subjectParam = params.get("subject");
    if (topicParam && topicParam !== currentTopic) {
      primeWithTopic(topicParam);
      askMutation.mutate(
        {
          data: {
            question: `Give me a concise opening overview of ${topicParam} — key concepts, clinical importance, and what I should focus on.`,
            mode: "standard",
            topic: topicParam,
            subject: subjectParam || (user?.examGoal
              ? `Student context: ${user.year || "BDS"} student preparing for ${user.examGoal}`
              : undefined),
          },
        },
        {
          onSuccess: (data) => {
            addMessage({
              role: "ai",
              content: data.reply ?? data.response,
              structured: data,
            });
          },
        }
      );
    }
  }, [search]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
  }, [messages, askMutation.isPending]);

  const sendMessage = (text: string, mode: AiAskBodyMode = activeMode) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    if (!currentTopic) {
      setCurrentTopic(trimmed.split(" ").slice(0, 6).join(" "));
    }

    const modeLabel = MODE_LABEL[mode];
    const displayMsg = modeLabel ? `[${modeLabel}] ${trimmed}` : trimmed;

    const history = messages
      .filter((m) => m.role === "user" || m.role === "ai")
      .slice(-8)
      .map((m) => ({
        role: (m.role === "ai" ? "assistant" : "user") as "user" | "assistant",
        content: m.content,
      }));

    addMessage({ role: "user", content: displayMsg });
    setInput("");

    askMutation.mutate(
      {
        data: {
          question: trimmed,
          mode,
          topic: currentTopic || trimmed.slice(0, 80),
          subject: user?.examGoal
            ? `Student context: ${user.year || "BDS"} student preparing for ${user.examGoal}`
            : undefined,
          history,
        },
      },
      {
        onSuccess: (data) => {
          addMessage({
            role: "ai",
            content: data.reply ?? data.response,
            structured: data,
          });
        },
      }
    );
  };

  const handleQuickActionFromBubble = (text: string, mode: AiAskBodyMode) => {
    sendMessage(text, mode);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleClearHistory = () => {
    clearHistory();
    setActiveMode("standard");
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-white max-w-4xl mx-auto border-x border-border shadow-sm">
      <header className="p-4 border-b border-border bg-white flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="bg-violet-100 p-2 rounded-xl">
            <BrainCircuit className="w-6 h-6 text-violet-600" />
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">AI Mentor</h1>
            {currentTopic ? (
              <p className="text-xs text-violet-600 font-medium truncate max-w-[160px]">
                📖 {currentTopic}
              </p>
            ) : (
              <p className="text-xs text-green-600 font-medium flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Online
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {activeMode !== "standard" && (
            <button
              onClick={() => setActiveMode("standard")}
              className="text-xs px-3 py-1.5 rounded-full bg-violet-100 text-violet-700 font-medium border border-violet-200 hover:bg-violet-200 transition-colors"
            >
              {MODE_LABEL[activeMode]} ✕
            </button>
          )}
          <button
            onClick={handleClearHistory}
            title="Clear conversation"
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border border-gray-200 text-gray-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors font-medium"
          >
            <Trash2 className="w-3 h-3" />
            Clear
          </button>
          <Link href="/viva">
            <button className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-purple-600 text-white font-medium border border-purple-600 hover:bg-purple-700 transition-colors">
              <Mic className="w-3 h-3" /> Start Viva
            </button>
          </Link>
        </div>
      </header>

      <ScrollArea className="flex-1 p-4 bg-gray-50/50" ref={scrollRef}>
        <div className="space-y-6 pb-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex max-w-[88%]",
                msg.role === "user" ? "ml-auto justify-end" : "mr-auto justify-start"
              )}
            >
              {msg.role === "user" ? (
                <div className="p-4 rounded-2xl rounded-br-sm bg-primary text-primary-foreground text-[15px] leading-relaxed shadow-sm">
                  {msg.content}
                </div>
              ) : (
                <AiBubble
                  msg={msg}
                  onQuickAction={handleQuickActionFromBubble}
                  currentTopic={currentTopic}
                />
              )}
            </motion.div>
          ))}

          {askMutation.isPending && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex max-w-[80%] mr-auto justify-start"
            >
              <div className="p-4 rounded-2xl bg-white border border-border rounded-bl-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-500 animate-spin" />
                <span className="text-sm text-muted-foreground">Mentor is thinking...</span>
              </div>
            </motion.div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 bg-white border-t border-border space-y-3">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-4 px-4">
          {QUICK_ACTIONS.map((action) => (
            <button
              key={action.id}
              onClick={() => {
                if (input.trim()) {
                  sendMessage(input, action.id);
                } else if (activeMode === action.id) {
                  setActiveMode("standard");
                } else {
                  setActiveMode(action.id);
                }
              }}
              className={cn(
                "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium whitespace-nowrap transition-colors shrink-0",
                activeMode === action.id
                  ? "bg-violet-600 text-white border-violet-600"
                  : "border-violet-200 bg-violet-50 text-violet-700 hover:bg-violet-100"
              )}
            >
              <action.icon className="w-3.5 h-3.5" />
              {action.label}
            </button>
          ))}
        </div>

        {activeMode !== "standard" && !input && (
          <AnimatePresence>
            <motion.p
              key={activeMode}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-xs text-violet-600 font-medium px-1"
            >
              {MODE_LABEL[activeMode]} active — type your topic and hit send
            </motion.p>
          </AnimatePresence>
        )}

        <form onSubmit={onSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              activeMode !== "standard"
                ? `Ask anything in ${MODE_LABEL[activeMode]} mode...`
                : "Ask anything about dentistry..."
            }
            className="h-12 bg-gray-50 border-gray-200 focus-visible:ring-violet-500"
            disabled={askMutation.isPending}
          />
          <Button
            type="submit"
            size="icon"
            className="h-12 w-12 bg-violet-600 hover:bg-violet-700 shrink-0"
            disabled={!input.trim() || askMutation.isPending}
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
