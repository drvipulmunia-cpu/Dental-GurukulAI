import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { BrainCircuit, BookOpen, Clock, Activity, GraduationCap } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <header className="py-6 px-6 md:px-12 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="bg-primary p-2 rounded-lg">
            <GraduationCap className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-bold text-2xl text-foreground">DentalGurukul</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost" data-testid="btn-login-nav">Log in</Button>
          </Link>
          <Link href="/signup">
            <Button data-testid="btn-signup-nav">Start Learning</Button>
          </Link>
        </div>
      </header>

      <main>
        <section className="pt-24 pb-32 px-6 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/10 text-accent font-medium text-sm mb-6">
            <BrainCircuit className="w-4 h-4" />
            AI-Powered Dental Education
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
            Learn Dentistry <span className="text-primary">Smarter</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            The self-paced learning platform for BDS students. Master concepts, prepare for exams, and feel confident with your own personal AI mentor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/signup">
              <Button size="lg" className="text-lg px-8 h-14" data-testid="btn-hero-cta">
                Get Started Free
              </Button>
            </Link>
          </div>
        </section>

        <section className="py-24 bg-gray-50 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <BookOpen className="text-blue-600 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Structured Content</h3>
                <p className="text-muted-foreground">High-yield notes, mnemonics, and key points curated specifically for dental exams.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                <div className="bg-violet-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <BrainCircuit className="text-violet-600 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">AI Tutor</h3>
                <p className="text-muted-foreground">Stuck on a concept? Ask the AI tutor to explain it simply, or test you in Viva mode.</p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                <div className="bg-green-100 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <Activity className="text-green-600 w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">Track Progress</h3>
                <p className="text-muted-foreground">Build streaks, earn XP, and know exactly what topics you need to revise next.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
