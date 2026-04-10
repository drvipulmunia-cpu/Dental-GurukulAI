import { useState, useEffect, useRef } from "react";
import { useAiAsk } from "@workspace/api-client-react";
import type { AiAskBodyMode } from "@workspace/api-client-react";
import { useUser } from "@/context/UserContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MarkdownMessage } from "@/components/MarkdownMessage";
import { BrainCircuit, Send, Sparkles, User, BookOpen, Stethoscope, Lightbulb, Activity, GitCompare } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Message = {
  role: 'user' | 'ai';
  content: string;
};

type QuickAction = {
  id: AiAskBodyMode;
  label: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  prompt: string;
};

const QUICK_ACTIONS: QuickAction[] = [
  { id: 'simple', label: 'Explain Simply', icon: Lightbulb, prompt: 'Please explain this concept simply, as if to a beginner dental student:' },
  { id: 'exam', label: 'Exam Mode', icon: BookOpen, prompt: 'Generate a long essay type question and standard answer key for:' },
  { id: 'viva', label: 'Viva Mode', icon: User, prompt: 'Ask me a viva question about this topic and wait for my answer:' },
  { id: 'clinical', label: 'Clinical Rele.', icon: Stethoscope, prompt: 'Explain the clinical relevance and application of:' },
  { id: 'mnemonic', label: 'Generate Mnemonic', icon: Sparkles, prompt: 'Create a memorable and easy mnemonic for:' },
  { id: 'revision', label: 'Rapid Revision', icon: Activity, prompt: 'Give me 5 rapid fire bullet points for quick revision on:' },
  { id: 'compare', label: 'Compare Topics', icon: GitCompare, prompt: 'Compare and contrast the following two dental concepts:' },
];

export default function AiTutor() {
  const { user } = useUser();
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', content: 'Hello! I am your DentalGurukul AI Mentor. What topic would you like to discuss today?' }
  ]);
  const [input, setInput] = useState("");
  const [currentTopic, setCurrentTopic] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const askMutation = useAiAsk();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo(0, scrollRef.current.scrollHeight);
    }
  }, [messages, askMutation.isPending]);

  const handleSend = (text: string, mode: AiAskBodyMode = "standard", prefix: string = "") => {
    if (!text.trim()) return;

    const userMsg = prefix ? `${prefix} ${text}` : text;
    const displayMsg = prefix ? `[${mode.charAt(0).toUpperCase() + mode.slice(1)} mode] ${text}` : text;

    if (!currentTopic && text.trim()) {
      const words = text.trim().split(' ').slice(0, 5).join(' ');
      setCurrentTopic(words);
    }

    setMessages(prev => [...prev, { role: 'user', content: displayMsg }]);
    setInput("");

    askMutation.mutate({
      data: {
        question: userMsg,
        mode,
        topic: currentTopic || text.slice(0, 80),
        subject: user?.examGoal ? `Student context: ${user.year || 'BDS'} student preparing for ${user.examGoal}` : undefined,
      }
    }, {
      onSuccess: (data) => {
        setMessages(prev => [...prev, { role: 'ai', content: data.response }]);
      }
    });
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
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
            <p className="text-xs text-green-600 font-medium flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Online
            </p>
          </div>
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
                "flex max-w-[85%]",
                msg.role === 'user' ? "ml-auto justify-end" : "mr-auto justify-start"
              )}
            >
              {msg.role === 'user' ? (
                <div className="p-4 rounded-2xl rounded-br-sm bg-primary text-primary-foreground text-[15px] leading-relaxed shadow-sm">
                  {msg.content}
                </div>
              ) : (
                <div className="p-4 rounded-2xl rounded-bl-sm bg-white border border-border shadow-sm">
                  <MarkdownMessage content={msg.content} />
                </div>
              )}
            </motion.div>
          ))}
          {askMutation.isPending && (
            <div className="flex max-w-[80%] mr-auto justify-start">
              <div className="p-4 rounded-2xl bg-white border border-border rounded-bl-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-violet-500 animate-spin" />
                <span className="text-sm text-muted-foreground">Mentor is thinking...</span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <div className="p-4 bg-white border-t border-border space-y-4">
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4">
          {QUICK_ACTIONS.map(action => (
            <button
              key={action.id}
              onClick={() => {
                if (input.trim()) {
                  handleSend(input, action.id, action.prompt);
                } else {
                  setInput(`${action.prompt} `);
                }
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-violet-200 bg-violet-50 text-violet-700 text-sm font-medium whitespace-nowrap hover:bg-violet-100 transition-colors shrink-0"
            >
              <action.icon className="w-3.5 h-3.5" />
              {action.label}
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="flex gap-2">
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Ask anything..."
            className="h-12 bg-gray-50 border-gray-200 focus-visible:ring-violet-500"
            disabled={askMutation.isPending}
          />
          <Button
            type="submit"
            size="icon"
            className="h-12 w-12 bg-violet-600 hover:bg-violet-700"
            disabled={!input.trim() || askMutation.isPending}
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
