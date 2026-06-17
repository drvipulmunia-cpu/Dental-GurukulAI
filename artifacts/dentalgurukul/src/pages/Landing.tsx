import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  BrainCircuit, BookOpen, Activity, GraduationCap, Mic,
  Star, Flame, Target, ChevronRight, Zap, Shield, Users,
  CheckCircle2, ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    color: "bg-blue-100 text-blue-600",
    title: "30 High-Yield Topics",
    desc: "Curated notes, mnemonics, and exam points across Dental Anatomy, Histology, and Oral Pathology.",
  },
  {
    icon: BrainCircuit,
    color: "bg-violet-100 text-violet-600",
    title: "AI Mentor — Not a Chatbot",
    desc: "Asks follow-up questions, gives memory tips, and adapts to your level. Like having a senior doctor beside you.",
  },
  {
    icon: Mic,
    color: "bg-purple-100 text-purple-600",
    title: "AI Viva Examiner",
    desc: "Simulate real oral viva exams. Get evaluated question-by-question. Earn XP based on accuracy.",
  },
  {
    icon: Zap,
    color: "bg-amber-100 text-amber-600",
    title: "MCQ Practice + Mixed Quiz",
    desc: "Pre-test & post-test for every topic. Mixed Bag quiz with 20 random questions and a 45-second timer.",
  },
  {
    icon: Activity,
    color: "bg-green-100 text-green-600",
    title: "Progress & Mastery Tracking",
    desc: "See your improvement per topic. Radar charts, mastery maps, and spaced repetition reminders built in.",
  },
  {
    icon: Shield,
    color: "bg-rose-100 text-rose-600",
    title: "Spaced Revision Engine",
    desc: "Topics automatically resurface when you're about to forget them. Never cram at the last minute again.",
  },
];

const stats = [
  { value: "30", label: "Topics Covered", icon: BookOpen },
  { value: "3", label: "Core Subjects", icon: Target },
  { value: "AI", label: "Powered Mentor", icon: BrainCircuit },
  { value: "Free", label: "Beta Access", icon: Star },
];

const targetAudience = [
  { emoji: "🦷", title: "BDS Students", desc: "From 1st year basics to final year clinicals" },
  { emoji: "🏥", title: "Interns & Clinicians", desc: "Quick refreshers before patient cases" },
  { emoji: "📋", title: "NEET MDS Aspirants", desc: "High-yield MCQs and viva prep" },
  { emoji: "🌏", title: "ADC / NBDE Candidates", desc: "Foundation dental sciences" },
];

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">

      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-primary p-1.5 rounded-lg">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-foreground">DentalGurukul</span>
            <span className="hidden sm:block text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide">AI Beta</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm" data-testid="btn-login-nav">Log in</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="shadow-sm" data-testid="btn-signup-nav">
                Start Free <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-20 pb-28 px-6">
        {/* Background decoration */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-violet-50 -z-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-primary/8 to-transparent rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-violet-100/50 to-transparent rounded-full blur-3xl -z-10" />

        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-8 border border-primary/20">
            <Zap className="w-4 h-4" />
            AI-Powered Dental Education — Phase 1 Beta
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
            Study Dentistry
            <br />
            <span className="text-primary">Like a Topper</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-4 max-w-2xl mx-auto leading-relaxed">
            The AI-powered learning platform built for BDS students, NEET MDS aspirants, and dental clinicians.
            Your personal mentor, examiner, and study planner — all in one.
          </p>

          <div className="flex flex-wrap gap-2 justify-center mb-10 text-sm text-muted-foreground">
            {["✓ AI Mentor that teaches, not just answers", "✓ AI Viva Examiner", "✓ Spaced revision engine", "✓ Free beta access"].map((t) => (
              <span key={t} className="bg-white border border-gray-200 rounded-full px-3 py-1 text-xs font-medium">{t}</span>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Link href="/signup">
              <Button size="lg" className="h-14 px-8 text-base shadow-md shadow-primary/25" data-testid="btn-hero-cta">
                Start Learning Free
                <ChevronRight className="w-5 h-5 ml-1" />
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="outline" className="h-14 px-8 text-base">
                Already a student? Log in
              </Button>
            </Link>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
                <div className="text-2xl font-bold text-primary mb-1">{s.value}</div>
                <div className="text-xs text-muted-foreground font-medium">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Who Is This For ── */}
      <section className="py-20 px-6 bg-gray-50/80">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Built for Every Stage of Your Dental Journey</h2>
            <p className="text-muted-foreground text-lg">Whether you're starting BDS or preparing for post-graduation entrance exams.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {targetAudience.map((a) => (
              <div key={a.title} className="bg-white rounded-2xl border border-gray-200 p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{a.emoji}</div>
                <h3 className="font-bold text-base mb-2">{a.title}</h3>
                <p className="text-sm text-muted-foreground">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Everything You Need to Master Dentistry</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">We've rebuilt the dental study experience from the ground up — structured, interactive, and adaptive.</p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="group bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-lg hover:border-primary/30 transition-all">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${f.color}`}>
                  <f.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gamification Section ── */}
      <section className="py-20 px-6 bg-gradient-to-br from-primary to-blue-700">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Learning That Feels Like a Game</h2>
          <p className="text-blue-100 text-lg mb-12 max-w-2xl mx-auto">
            Earn XP, build streaks, level up, and collect badges as you master topics. Studying dentistry has never been this addictive.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: Flame, title: "Daily Streaks", desc: "Study every day and keep your streak alive. Consistency beats cramming.", color: "text-amber-300" },
              { icon: Star, title: "XP & Levels", desc: "Earn XP for completing topics, quizzes, and viva sessions. Level up as you grow.", color: "text-yellow-300" },
              { icon: Target, title: "Mastery Badges", desc: "Hit 80%+ on a topic to earn the Mastered badge. Track your depth of knowledge.", color: "text-green-300" },
            ].map((g) => (
              <div key={g.title} className="bg-white/10 backdrop-blur rounded-2xl border border-white/20 p-6">
                <g.icon className={`w-8 h-8 ${g.color} mb-4 mx-auto`} />
                <h3 className="font-bold text-white text-lg mb-2">{g.title}</h3>
                <p className="text-blue-100 text-sm leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── What's Inside ── */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">Phase 1 Curriculum</h2>
            <p className="text-muted-foreground">30 topics across 3 core subjects, with more coming.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: "Dental Anatomy",
                color: "border-blue-200 bg-blue-50",
                badge: "bg-blue-100 text-blue-800",
                topics: ["Tooth Numbering Systems", "Permanent Incisors & Canines", "Premolars & Molars", "Angle's Classification", "TMJ Anatomy", "Deciduous Teeth", "+ 4 more"],
              },
              {
                title: "Dental Histology",
                color: "border-violet-200 bg-violet-50",
                badge: "bg-violet-100 text-violet-800",
                topics: ["Enamel Structure & Proteins", "Dentine & Pulp Complex", "Cementum & Periodontal", "Oral Mucosa", "Alveolar Bone", "Gingival Histology", "+ 4 more"],
              },
              {
                title: "Oral Pathology",
                color: "border-green-200 bg-green-50",
                badge: "bg-green-100 text-green-800",
                topics: ["Dental Caries", "Pulpitis & Periapical", "Periodontal Disease", "Oral Cancer & OSCC", "White Lesions", "Odontogenic Cysts", "+ 4 more"],
              },
            ].map((sub) => (
              <div key={sub.title} className={`rounded-2xl border p-6 ${sub.color}`}>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${sub.badge} mb-4 inline-block`}>{sub.title}</span>
                <ul className="space-y-2 mt-2">
                  {sub.topics.map((t) => (
                    <li key={t} className="text-sm flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-500 mt-0.5 shrink-0" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-sm text-primary font-semibold mb-4">
            <Users className="w-4 h-4" /> Join students already using DentalGurukul
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Study Smarter?</h2>
          <p className="text-muted-foreground mb-8">Free during beta. No credit card required. Start in 30 seconds.</p>
          <Link href="/signup">
            <Button size="lg" className="h-14 px-10 text-base shadow-md shadow-primary/25">
              Create Your Free Account <ChevronRight className="w-5 h-5 ml-1" />
            </Button>
          </Link>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-8 px-6 border-t border-gray-100 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1 rounded">
              <GraduationCap className="w-4 h-4 text-white" />
            </div>
            <span className="font-semibold text-foreground">DentalGurukul AI</span>
            <span>— Phase 1 Beta</span>
          </div>
          <p>Built for BDS students, NEET MDS aspirants & dental clinicians.</p>
        </div>
      </footer>
    </div>
  );
}
